import type { Cabinet, PlacementRules, Wine, WineType } from "../models";

// What the user wants in each rack or zone: wine types, and bottles to open
// soon or to keep. Wishes, not prohibitions: they order the places the card
// suggests, and never refuse a bottle the user puts somewhere by hand.

export type WineStage = "soon" | "keep" | "";

export function hasRules(rules: PlacementRules | undefined | null): boolean {
  return !!rules && (!!rules.types?.length || !!rules.stage || !!rules.note?.trim());
}

// Same inheritance as the accepted bottle sizes: a bin, crate or shelf may
// have its own rules (empty ones lift the rack's), else it follows the rack.
export function rulesFor(cabinet: Cabinet | undefined, zone: string | undefined | null): PlacementRules {
  const own = zone
    ? (cabinet?.storage_rows || []).find((sr) => `storage-${sr.row}` === zone)?.placement_rules
    : undefined;
  return own ?? cabinet?.placement_rules ?? {};
}

// Same reading of the years as the backend's disposition.py, except that a
// bottle with no year at all is unknown here rather than "drink now": nothing
// says it should go with the ones to open soon.
export function wineStage(wine: Partial<Wine>, year = new Date().getFullYear()): WineStage {
  const window = (String(wine.drink_window || "").match(/(?:19|20)\d{2}/g) || []).map(Number);
  if (window.length >= 2) return year < window[0] ? "keep" : "soon";
  if (window.length || /^\s*\d{4}\s*$/.test(String(wine.drink_by || ""))) return "soon";
  return "";
}

// How well a zone's rules suit a bottle: 1 or 2 rules met, 0 when none says
// anything about it, -1 for the wrong stage, -2 for the wrong type.
export function ruleScore(cabinet: Cabinet | undefined, zone: string | undefined | null, wine: Partial<Wine>): number {
  const rules = rulesFor(cabinet, zone);
  let score = 0;
  if (rules.types?.length && wine.type) {
    if (!rules.types.includes(wine.type as WineType)) return -2;
    score++;
  }
  const stage = wineStage(wine);
  if (rules.stage && stage) {
    if (rules.stage !== stage) return -1;
    score++;
  }
  return score;
}
