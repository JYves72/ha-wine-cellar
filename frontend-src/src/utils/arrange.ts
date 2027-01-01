import { Cabinet, Wine, WineType, getWineTypeLabels, getShelfSlotGroups, getSteppedSlotGroups } from "../models";
import { drinkByYear, normalizeText } from "./search";
import {
  Container,
  containerKey,
  containerLabel,
  containerOf,
  containerUsage,
  containersOf,
  storageRowFor,
  dominantType,
  TYPE_DOMINANCE,
} from "./location";
import { cuveeKey } from "./suggest";
import { BottleSizesConfig, acceptsSize } from "./bottle-sizes";
import { ruleScore } from "./placement-rules";
import { t } from "../i18n";

// Reading the cellar's current state back as advice.
//
// There are no declared zone rules to check against, so nothing here can say
// "this bottle is in the wrong place" — only "these bottles disagree with each
// other". Every finding is a disagreement inside the cellar's own arrangement,
// which is what makes it checkable without the user having configured anything.
//
// This runs once in a while — after scanning a cellar in, mostly — so it is
// deliberately conservative: a cellar always has some scatter, and a finding
// that fires on every small imperfection becomes a badge people learn to
// ignore.

export type FindingKind = "consolidate" | "outlier" | "buried";

export interface Move {
  wine: Wine;
  from: Container;
  to: Container;
  fromLabel: string;
  toLabel: string;
}

export interface Finding {
  // Stable across re-analysis: dismissing one has to keep it dismissed.
  id: string;
  kind: FindingKind;
  title: string;
  detail: string;
  wines: Wine[];
  // Empty when the fix is physical but not expressible as single moves — a
  // swap needs two bottles to trade places, and pretending otherwise would
  // write positions the cellar does not actually have.
  moves: Move[];
}

const MIN_GROUP_BOTTLES = 3;
const MIN_CONTAINER_BOTTLES = 4;
const MAX_INTRUDERS = 2;

const groupKey = (w: Wine) =>
  `${cuveeKey(w.name)}|${normalizeText(w.winery).trim()}`.replace(/^\||\|$/g, "");

// Two bottles of the very same wine (same cuvée, producer and vintage): the
// one easiest to reach is the one that gets opened first.
const sameWine = (a: Wine, b: Wine) =>
  groupKey(a) !== "" && groupKey(a) === groupKey(b) && (a.vintage ?? null) === (b.vintage ?? null);

// A bottle whose window is closing: explicitly marked drink/past, or carrying a
// drink-by year that has arrived.
function isDrinkSoon(wine: Wine): boolean {
  const code = (wine.disposition || "").toUpperCase();
  if (code === "D" || code === "P") return true;
  const year = drinkByYear(wine);
  return year !== null && year <= new Date().getFullYear();
}

function isKeeper(wine: Wine): boolean {
  return (wine.disposition || "").toUpperCase() === "H" && !isDrinkSoon(wine);
}

// Containers that actually exist in the current rack layout. Bottles can
// outlive a deleted storage row, but proposing a move into one would be
// proposing a move into nothing.
function liveContainers(cabinets: Cabinet[]): Map<string, { container: Container; cabinet: Cabinet }> {
  const out = new Map<string, { container: Container; cabinet: Cabinet }>();
  for (const cabinet of cabinets) {
    for (const container of containersOf(cabinet)) {
      out.set(containerKey(container), { container, cabinet });
    }
  }
  return out;
}

function placedWines(wines: Wine[], live: ReturnType<typeof liveContainers>) {
  return wines
    .map((wine) => ({ wine, container: containerOf(wine) }))
    .filter(
      (x): x is { wine: Wine; container: Container } =>
        x.container !== null && live.has(containerKey(x.container))
    );
}

// Bottles of one wine scattered across several places. The fix is real work,
// so only worth raising for a series big enough to be worth gathering.
function findScatter(
  placed: { wine: Wine; container: Container }[],
  live: ReturnType<typeof liveContainers>,
  cabinets: Cabinet[],
  wines: Wine[],
  language?: string,
  sizes?: BottleSizesConfig
): Finding[] {
  const groups = new Map<string, { wine: Wine; container: Container }[]>();
  for (const entry of placed) {
    const k = groupKey(entry.wine);
    if (!k) continue;
    const list = groups.get(k);
    if (list) list.push(entry);
    else groups.set(k, [entry]);
  }

  const out: Finding[] = [];
  for (const [key, entries] of groups) {
    if (entries.length < MIN_GROUP_BOTTLES) continue;
    const byContainer = new Map<string, { wine: Wine; container: Container }[]>();
    for (const e of entries) {
      const ck = containerKey(e.container);
      const list = byContainer.get(ck);
      if (list) list.push(e);
      else byContainer.set(ck, [e]);
    }
    if (byContainer.size < 2) continue;

    // Gather towards wherever most of the series already sits, preferring the
    // one that can actually take the rest.
    const candidates = [...byContainer.entries()]
      .map(([ck, held]) => {
        const entry = live.get(ck)!;
        // Bottles too big (or too small) for this place cannot be gathered here.
        const strays = entries.filter(
          (e) =>
            containerKey(e.container) !== ck &&
            acceptsSize(sizes, entry.cabinet, entry.container.zone, e.wine) &&
            ruleScore(entry.cabinet, entry.container.zone, e.wine) >= 0
        );
        const usage = containerUsage(entry.container, entry.cabinet, wines);
        return { ck, held, strays, free: usage.free, container: entry.container };
      })
      .filter((c) => c.strays.length > 0)
      .sort((a, b) => (b.free >= b.strays.length ? 1 : 0) - (a.free >= a.strays.length ? 1 : 0) || b.held.length - a.held.length || b.free - a.free);

    const target = candidates[0];
    if (!target || target.free < 1) continue;

    const strays = target.strays;
    const movable = strays.slice(0, Number.isFinite(target.free) ? target.free : strays.length);
    if (!movable.length) continue;

    const targetLabel = containerLabel(target.container, cabinets, language);
    const name = entries[0].wine.name || entries[0].wine.winery || t("ui.arrangement.findings.consolidateFallbackName", language);
    const partial = movable.length < strays.length;
    out.push({
      id: `consolidate:${key}`,
      kind: "consolidate",
      title: t("ui.arrangement.findings.consolidateTitle", language, {
        name,
        n: entries.length,
        plural: entries.length === 1 ? "" : "s",
        m: byContainer.size,
        placesPlural: byContainer.size === 1 ? "" : "s",
      }),
      detail: partial
        ? t("ui.arrangement.findings.consolidateDetailPartial", language, {
            targetLabel,
            held: target.held.length,
            movable: movable.length,
            strays: strays.length,
          })
        : t("ui.arrangement.findings.consolidateDetailFull", language, {
            targetLabel,
            held: target.held.length,
            movable: movable.length,
          }),
      wines: entries.map((e) => e.wine),
      moves: movable.map((e) => ({
        wine: e.wine,
        from: e.container,
        to: target.container,
        fromLabel: containerLabel(e.container, cabinets, language),
        toLabel: targetLabel,
      })),
    });
  }
  return out;
}

// A bin that is overwhelmingly one kind of wine, with a couple of bottles that
// are not. The bin's purpose was never declared, but at this concentration it
// plainly has one.
function findOutliers(
  placed: { wine: Wine; container: Container }[],
  live: ReturnType<typeof liveContainers>,
  cabinets: Cabinet[],
  wines: Wine[],
  language?: string,
  sizes?: BottleSizesConfig
): Finding[] {
  const byContainer = new Map<string, Wine[]>();
  for (const e of placed) {
    const ck = containerKey(e.container);
    const list = byContainer.get(ck);
    if (list) list.push(e.wine);
    else byContainer.set(ck, [e.wine]);
  }

  // Where each type feels at home, for suggesting somewhere better.
  const homes = new Map<WineType, { container: Container; cabinet: Cabinet; count: number }[]>();
  for (const [ck, bottles] of byContainer) {
    const dom = dominantType(bottles);
    if (!dom || dom.share < TYPE_DOMINANCE) continue;
    const entry = live.get(ck)!;
    const list = homes.get(dom.type) || [];
    list.push({ ...entry, count: bottles.filter((w) => w.type === dom.type).length });
    homes.set(dom.type, list);
  }

  const out: Finding[] = [];
  for (const [ck, bottles] of byContainer) {
    if (bottles.length < MIN_CONTAINER_BOTTLES) continue;
    const dom = dominantType(bottles);
    if (!dom || dom.share < TYPE_DOMINANCE) continue;
    // A bottle the user's own rules want here is no intruder.
    const held = live.get(ck)!;
    const intruders = bottles.filter(
      (w) => w.type !== dom.type && ruleScore(held.cabinet, held.container.zone, w) <= 0
    );
    if (!intruders.length || intruders.length > MAX_INTRUDERS) continue;

    const here = held;
    const moves: Move[] = [];
    for (const wine of intruders) {
      const better = (homes.get(wine.type) || [])
        .filter(
          (h) =>
            containerKey(h.container) !== ck &&
            acceptsSize(sizes, h.cabinet, h.container.zone, wine) &&
            ruleScore(h.cabinet, h.container.zone, wine) >= 0
        )
        .map((h) => ({ ...h, free: containerUsage(h.container, h.cabinet, wines).free }))
        .filter((h) => h.free > 0)
        .sort((a, b) => b.count - a.count || b.free - a.free)[0];
      if (!better) continue;
      moves.push({
        wine,
        from: here.container,
        to: better.container,
        fromLabel: containerLabel(here.container, cabinets, language),
        toLabel: containerLabel(better.container, cabinets, language),
      });
    }
    if (!moves.length) continue;

    const label = containerLabel(here.container, cabinets, language);
    const typeName = getWineTypeLabels(language)[dom.type] || dom.type;
    out.push({
      id: `outlier:${ck}:${dom.type}`,
      kind: "outlier",
      title: t("ui.arrangement.findings.outlierTitle", language, { label, pct: Math.round(dom.share * 100), type: typeName }),
      detail: t(
        intruders.length === 1 ? "ui.arrangement.findings.outlierDetailOne" : "ui.arrangement.findings.outlierDetailMany",
        language,
        { n: intruders.length, type: typeName }
      ),
      wines: intruders,
      moves,
    });
  }
  return out;
}

// Whether a container has physically fixed, individually reachable slots
// (a shelf's boards, or a stepped compressor zone's single-depth rows) —
// used to keep them out of the generic front-to-back "buried" check below,
// since neither has anything a bottle could sit "behind" the way a bulk
// bin's pile does.
function isLeveledZone(container: Container, cabinets: Cabinet[]): boolean {
  if (container.kind !== "zone") return false;
  const cabinet = cabinets.find((c) => c.id === container.cabinetId);
  const type = storageRowFor(cabinet, container.zone)?.type;
  return type === "shelf" || type === "stepped";
}

// A shelf zone stacks several independent boards, each with its own
// front/back lanes; a stepped zone stacks several single-depth rows —
// both share one flat depth range per zone (see getShelfSlotGroups /
// getSteppedSlotGroups). Returns null for anything else.
function levelOf(container: Container, cabinets: Cabinet[], depth: number): number | null {
  if (container.kind !== "zone") return null;
  const cabinet = cabinets.find((c) => c.id === container.cabinetId);
  const sr = cabinet ? storageRowFor(cabinet, container.zone) : undefined;
  if (!sr) return null;
  if (sr.type === "shelf") {
    const group = getShelfSlotGroups(sr.shelf_levels).find((g) => depth >= g.start && depth < g.start + g.size);
    return group ? group.level : null;
  }
  if (sr.type === "stepped") {
    const group = getSteppedSlotGroups(sr.stepped_levels).find((g) => depth >= g.start && depth < g.start + g.size);
    return group ? group.level : null;
  }
  return null;
}

// A bottle whose drinking window is closing, stuck behind or under bottles
// meant to be kept. No move is proposed: freeing it means two bottles trading
// places, and writing that as one-way moves would misdescribe the rack.
//
// Shelf and stepped zones are excluded here: a shelf board slides out on
// rails (front/back lanes are equally reachable) and a stepped zone is only
// ever one bottle deep — neither has anything a bottle sits "behind". Their
// actual accessibility concern is which stacked level a bottle sits on,
// handled separately by findWrongLevel.
function findBuried(
  placed: { wine: Wine; container: Container }[],
  cabinets: Cabinet[],
  language?: string
): Finding[] {
  const byContainer = new Map<string, { wine: Wine; container: Container }[]>();
  for (const e of placed) {
    const ck = containerKey(e.container);
    const list = byContainer.get(ck);
    if (list) list.push(e);
    else byContainer.set(ck, [e]);
  }

  const out: Finding[] = [];
  for (const entries of byContainer.values()) {
    if (entries.length < 2) continue;
    if (isLeveledZone(entries[0].container, cabinets)) continue;
    for (const e of entries) {
      if (!isDrinkSoon(e.wine)) continue;
      const depth = e.wine.depth || 0;
      // A bottle of the same wine in front gets opened first: this one
      // isn't in the way of anything.
      if (entries.some((o) => o !== e && sameWine(o.wine, e.wine) && (o.wine.depth || 0) < depth)) continue;
      const inFront = entries.filter((o) => (o.wine.depth || 0) < depth && isKeeper(o.wine));
      if (!inFront.length) continue;
      const label = containerLabel(e.container, cabinets, language);
      const year = drinkByYear(e.wine);
      const name = e.wine.name || t("ui.arrangement.findings.buriedFallbackName", language);
      out.push({
        id: `buried:${e.wine.id}`,
        kind: "buried",
        title: year
          ? t("ui.arrangement.findings.buriedTitleWithYear", language, { name, year })
          : t("ui.arrangement.findings.buriedTitleNoYear", language, { name }),
        detail: t(
          inFront.length === 1 ? "ui.arrangement.findings.buriedDetailOne" : "ui.arrangement.findings.buriedDetailMany",
          language,
          { slot: depth + 1, label, n: inFront.length }
        ),
        wines: [e.wine, ...inFront.map((o) => o.wine)],
        moves: [],
      });
    }
  }
  return out;
}

// A leveled-zone accessibility concern: when a shelf has 2+ stacked boards,
// or a stepped compressor zone has 2+ stacked rows, the lower ones are more
// work to reach than the higher ones (unlike front vs back on a shelf, which
// the sliding board makes equally reachable — see findBuried above). Flags a
// bottle due soon sitting on a lower level while a bottle marked to keep sits
// on a higher one in the same zone.
function findWrongLevel(
  placed: { wine: Wine; container: Container }[],
  cabinets: Cabinet[],
  language?: string
): Finding[] {
  const byContainer = new Map<string, { wine: Wine; container: Container }[]>();
  for (const e of placed) {
    const ck = containerKey(e.container);
    const list = byContainer.get(ck);
    if (list) list.push(e);
    else byContainer.set(ck, [e]);
  }

  const out: Finding[] = [];
  for (const entries of byContainer.values()) {
    const first = entries[0];
    if (!isLeveledZone(first.container, cabinets)) continue;
    const cabinet = cabinets.find((c) => c.id === first.container.cabinetId);
    const sr = cabinet ? storageRowFor(cabinet, first.container.zone) : undefined;
    const levelCount = sr?.type === "shelf"
      ? (sr.shelf_levels || []).length
      : sr?.type === "stepped"
        ? (sr.stepped_levels || []).length
        : 0;
    if (levelCount < 2) continue;

    // One finding per wine and zone, even with several of its bottles down there.
    const reported: Wine[] = [];
    for (const e of entries) {
      if (!isDrinkSoon(e.wine)) continue;
      const myLevel = levelOf(e.container, cabinets, e.wine.depth || 0);
      if (myLevel === null) continue;
      // A bottle of the same wine on a higher board gets taken first, so
      // this one being lower down is no problem.
      const sameWineHigher = entries.some((o) => {
        if (o === e || !sameWine(o.wine, e.wine)) return false;
        const oLevel = levelOf(o.container, cabinets, o.wine.depth || 0);
        return oLevel !== null && oLevel > myLevel;
      });
      if (sameWineHigher || reported.some((w) => sameWine(w, e.wine))) continue;
      const aboveKeepers = entries.filter((o) => {
        const oLevel = levelOf(o.container, cabinets, o.wine.depth || 0);
        return oLevel !== null && oLevel > myLevel && isKeeper(o.wine);
      });
      if (!aboveKeepers.length) continue;
      reported.push(e.wine);

      const label = containerLabel(e.container, cabinets, language);
      const year = drinkByYear(e.wine);
      const name = e.wine.name || t("ui.arrangement.findings.buriedFallbackName", language);
      out.push({
        id: `wrongLevel:${e.wine.id}`,
        kind: "buried",
        title: year
          ? t("ui.arrangement.findings.buriedTitleWithYear", language, { name, year })
          : t("ui.arrangement.findings.buriedTitleNoYear", language, { name }),
        detail: t(
          aboveKeepers.length === 1 ? "ui.arrangement.findings.wrongLevelDetailOne" : "ui.arrangement.findings.wrongLevelDetailMany",
          language,
          { label, n: aboveKeepers.length }
        ),
        wines: [e.wine, ...aboveKeepers.map((o) => o.wine)],
        moves: [],
      });
    }
  }
  return out;
}

const KIND_ORDER: FindingKind[] = ["consolidate", "outlier", "buried"];

// Everything the cellar's own arrangement disagrees about, minus what the user
// has waved off for good.
export function analyzeArrangement(
  wines: Wine[],
  cabinets: Cabinet[],
  dismissed: string[] = [],
  language?: string,
  sizes?: BottleSizesConfig
): Finding[] {
  const live = liveContainers(cabinets);
  const placed = placedWines(wines, live);
  const hidden = new Set(dismissed);
  return [
    ...findScatter(placed, live, cabinets, wines, language, sizes),
    ...findOutliers(placed, live, cabinets, wines, language, sizes),
    ...findBuried(placed, cabinets, language),
    ...findWrongLevel(placed, cabinets, language),
  ]
    .filter((f) => !hidden.has(f.id))
    .sort((a, b) => KIND_ORDER.indexOf(a.kind) - KIND_ORDER.indexOf(b.kind));
}
