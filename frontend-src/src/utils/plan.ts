import type { Cabinet, Wine } from "../models";
import { Container, containerLabel, containerUsage, containersOf, nextOpenSlot, placementIn } from "./location";
import { BottleSizesConfig, acceptsSize } from "./bottle-sizes";
import { ruleScore, rulesFor } from "./placement-rules";
import { heldBottle, quickDestination } from "./suggest";

// The AI placement plan, apart from the AI itself: what it is told about the
// racks, and what becomes of its answer. The AI only names a place; the exact
// slot, the room, the bottle size and the user's rules are settled here.

export const MAX_PLAN_BOTTLES = 40; // the backend's own limit
const MAX_PLACES = 100;
const MAX_HOLDS = 15;

export interface PlanPlace {
  id: string;
  cabinet: Cabinet;
  zone: string; // "" = the rack's plain grid, as one place
  label: string;
  free: number;
}

export interface PlanEntry {
  wine: Wine;
  label: string;
  reason: string;
  byCard: boolean; // the AI gave nothing usable
  placement: Partial<Wine> | null; // null: no free place
}

// The next free spot of a place, or null when it is full.
function spotIn(place: PlanPlace, wines: Wine[]): { container: Container; placement: Partial<Wine> } | null {
  const slot = place.zone ? null : nextOpenSlot(place.cabinet, wines);
  if (!place.zone && !slot) return null;
  const container: Container = place.zone
    ? { cabinetId: place.cabinet.id, kind: place.zone === "bottom" ? "bottom" : "zone", zone: place.zone, row: null, col: null }
    : { cabinetId: place.cabinet.id, kind: "slot", zone: "", row: slot!.row, col: slot!.col };
  const placement = placementIn(container, place.cabinet, wines);
  return placement && { container, placement };
}

export function planPlaces(cabinets: Cabinet[], wines: Wine[], language?: string): PlanPlace[] {
  const out: PlanPlace[] = [];
  for (const cabinet of cabinets) {
    let gridFree = 0;
    for (const c of containersOf(cabinet)) {
      const { free } = containerUsage(c, cabinet, wines);
      if (c.kind === "slot") gridFree += free;
      else if (free > 0) {
        out.push({ id: "", cabinet, zone: c.zone, label: containerLabel(c, cabinets, language), free: Math.min(free, 999) });
      }
    }
    if (gridFree > 0) out.push({ id: "", cabinet, zone: "", label: cabinet.name, free: gridFree });
  }
  return out.slice(0, MAX_PLACES).map((p, i) => ({ ...p, id: `P${i + 1}` }));
}

// What the backend's plan_placement command takes for each place.
export function describePlaces(places: PlanPlace[], wines: Wine[]) {
  return places.map((p) => {
    const rules = rulesFor(p.cabinet, p.zone);
    const held = new Map<string, number>();
    for (const w of wines) {
      if (w.cabinet_id !== p.cabinet.id || (w.zone || "") !== p.zone) continue;
      const line = [w.winery, w.name, w.vintage, w.region].filter(Boolean).join(", ").slice(0, 180);
      held.set(line, (held.get(line) || 0) + 1);
    }
    return {
      id: p.id,
      name: p.label.slice(0, 200),
      free: p.free,
      types: rules.types || [],
      stage: rules.stage || "",
      note: (rules.note || "").trim(),
      holds: [...held].slice(0, MAX_HOLDS).map(([line, n]) => (n > 1 ? `${n}x ${line}` : line)),
    };
  });
}

// Turns the AI's answer into exact slots. A bottle it forgot, sent to a place
// that is full or of the wrong size, or sent against the user's rules while a
// suitable place is free, gets the card's own suggestion instead.
export function resolvePlan(
  bottles: Wine[],
  answer: Record<string, { place: string; reason: string }>,
  places: PlanPlace[],
  wines: Wine[],
  cabinets: Cabinet[],
  language?: string,
  sizes?: BottleSizesConfig
): PlanEntry[] {
  const occupied = [...wines];
  return bottles.map((wine) => {
    const choice = answer[wine.id];
    const place = places.find((p) => p.id === choice?.place);
    const spot = place && acceptsSize(sizes, place.cabinet, place.zone, wine) ? spotIn(place, occupied) : null;
    const own = !spot || ruleScore(place!.cabinet, place!.zone, wine) < 0
      ? quickDestination(wine, occupied, cabinets, 1, language, sizes)
      : null;
    const ownCabinet = cabinets.find((c) => c.id === own?.placement.cabinet_id);
    const useOwn = !!own && (!spot || ruleScore(ownCabinet, own.placement.zone, wine) >= 0);
    const entry: PlanEntry = useOwn
      ? { wine, label: own!.label, reason: own!.reason, byCard: true, placement: own!.placement }
      : spot
        ? { wine, label: containerLabel(spot.container, cabinets, language), reason: choice!.reason, byCard: false, placement: spot.placement }
        : { wine, label: "", reason: "", byCard: true, placement: null };
    if (entry.placement) occupied.push(heldBottle(wine, entry.placement));
    return entry;
  });
}

const where = (w: Partial<Wine>) =>
  [w.cabinet_id || "", w.zone || "", w.row ?? "", w.col ?? "", w.depth || 0].join("|");

export function isFree(placement: Partial<Wine>, wines: Wine[]): boolean {
  return !wines.some((w) => w.cabinet_id && where(w) === where(placement));
}

export function isAt(wine: Partial<Wine> | undefined, placement: Partial<Wine>): boolean {
  return !!wine && where(wine) === where(placement);
}
