import { Cabinet, Wine } from "../models";
import { t } from "../i18n";

// Bottle sizes, mirroring the backend's bottle_sizes.py: a bottle keeps only
// the id of its size, and no id means the standard 75 cl bottle.

export const STANDARD_SIZE = "standard";
export const MIN_SIZE_ML = 50;
export const MAX_SIZE_ML = 30000;

export interface BottleSize {
  id: string;
  name: string; // "" = the built-in's translated name
  ml: number;
  enabled: boolean;
  builtin?: boolean;
}

export type VolumeUnit = "cl" | "ml" | "l" | "fl_oz";
export const VOLUME_UNITS: VolumeUnit[] = ["cl", "ml", "l", "fl_oz"];

export interface BottleSizesConfig {
  enabled: boolean;
  sizes: BottleSize[];
  unitSetting: VolumeUnit | ""; // "" = follow Home Assistant's country
  unit: VolumeUnit; // the one volumes are shown in
}

export const NO_BOTTLE_SIZES: BottleSizesConfig = { enabled: false, sizes: [], unitSetting: "", unit: "cl" };

const ML_PER: Record<VolumeUnit, number> = { ml: 1, cl: 10, l: 1000, fl_oz: 29.5735 };

// How wine labels state the volume where the user lives: ml in the US and
// Canada, litres in the German-speaking countries, cl elsewhere.
export function countryUnit(hass: any): VolumeUnit {
  const country = String(hass?.config?.country || "").toUpperCase();
  if (["US", "CA", "AU", "NZ", "ZA", "CL", "AR", "MX", "JP", "CN", "IN"].includes(country)) return "ml";
  if (["DE", "AT", "CH", "LI"].includes(country)) return "l";
  if (!country && hass?.config?.unit_system?.volume === "gal") return "ml";
  return "cl";
}

export function bottleSizesConfig(caps: any, hass: any): BottleSizesConfig {
  const unitSetting = VOLUME_UNITS.includes(caps?.volume_unit) ? (caps.volume_unit as VolumeUnit) : "";
  return {
    enabled: caps?.bottle_sizes_enabled === true,
    sizes: Array.isArray(caps?.bottle_sizes) ? caps.bottle_sizes : [],
    unitSetting,
    unit: unitSetting || countryUnit(hass),
  };
}

export function unitLabel(unit: VolumeUnit): string {
  return unit === "l" ? "L" : unit === "fl_oz" ? "fl oz" : unit;
}

// A volume in the user's unit, for a number field.
export function mlToUnit(ml: number, unit: VolumeUnit): number {
  return Number((ml / ML_PER[unit]).toFixed(unit === "l" ? 3 : 1));
}

export function unitToMl(value: number, unit: VolumeUnit): number {
  return Math.round(value * ML_PER[unit]);
}

// "75 cl", "1,5 L", "50.7 fl oz". From one litre up, metric sizes read in
// litres whatever the unit, the way magnums are labelled.
export function formatVolume(ml: number, unit: VolumeUnit, language?: string): string {
  const shown: VolumeUnit = unit !== "fl_oz" && ml >= 1000 ? "l" : unit;
  const number = mlToUnit(ml, shown).toLocaleString(language || undefined, { maximumFractionDigits: 3 });
  return `${number} ${unitLabel(shown)}`;
}

export function sizeId(item: { bottle_size?: string } | null | undefined): string {
  return item?.bottle_size || STANDARD_SIZE;
}

export function isStandardSize(item: { bottle_size?: string } | null | undefined): boolean {
  return sizeId(item) === STANDARD_SIZE;
}

// The size with this id; one that no longer exists reads as standard.
export function findSize(config: BottleSizesConfig, id: string | undefined): BottleSize {
  return (
    config.sizes.find((s) => s.id === (id || STANDARD_SIZE)) ||
    config.sizes.find((s) => s.id === STANDARD_SIZE) || {
      id: STANDARD_SIZE,
      name: "",
      ml: 750,
      enabled: true,
      builtin: true,
    }
  );
}

export function sizeName(size: BottleSize, language?: string): string {
  return size.name || t(`bottleSize.${size.id}`, language);
}

// "Magnum 1,5 L"
export function sizeLabel(size: BottleSize, config: BottleSizesConfig, language?: string): string {
  return `${sizeName(size, language)} ${formatVolume(size.ml, config.unit, language)}`;
}

// The size of a bottle worth pointing out: "" for a standard one, or when the
// option is off.
export function specialSizeLabel(
  config: BottleSizesConfig | undefined,
  item: { bottle_size?: string },
  language?: string
): string {
  if (!config?.enabled) return "";
  const size = findSize(config, item.bottle_size);
  return size.id === STANDARD_SIZE ? "" : sizeLabel(size, config, language);
}

// Sizes to pick from: the enabled ones, plus `keep` (already chosen ones that
// were disabled since).
export function offeredSizes(config: BottleSizesConfig, keep: (string | undefined)[] = []): BottleSize[] {
  return config.sizes.filter((s) => s.enabled || keep.includes(s.id));
}

// Size ids a zone takes; empty means all of them. A bin, crate or shelf may
// have its own list (an empty one lifts the rack's), else it follows the rack.
export function acceptedSizes(cabinet: Cabinet | undefined, zone: string | undefined | null): string[] {
  const own = zone
    ? (cabinet?.storage_rows || []).find((sr) => `storage-${sr.row}` === zone)?.accepted_sizes
    : undefined;
  return own ?? cabinet?.accepted_sizes ?? [];
}

export function acceptsSize(
  config: BottleSizesConfig | undefined,
  cabinet: Cabinet | undefined,
  zone: string | undefined | null,
  item: { bottle_size?: string }
): boolean {
  if (!config?.enabled || !cabinet) return true;
  const accepted = acceptedSizes(cabinet, zone);
  return !accepted.length || accepted.includes(findSize(config, item.bottle_size).id);
}

// Same rule as the backend: a bottle that stays in its zone with the same
// size is never refused, so restricting a zone leaves its bottles alone.
export function canMoveTo(
  config: BottleSizesConfig | undefined,
  cabinet: Cabinet | undefined,
  zone: string | undefined | null,
  wine: Partial<Wine>
): boolean {
  if (cabinet && wine.cabinet_id === cabinet.id && (wine.zone || "") === (zone || "")) return true;
  return acceptsSize(config, cabinet, zone, wine);
}

export function acceptedLabel(
  config: BottleSizesConfig,
  cabinet: Cabinet | undefined,
  zone: string | undefined | null,
  language?: string
): string {
  return acceptedSizes(cabinet, zone)
    .map((id) => config.sizes.find((s) => s.id === id))
    .filter((s): s is BottleSize => !!s)
    .map((s) => sizeName(s, language))
    .join(", ");
}

// CSV cell, in ml and English whatever the screen shows, so a file opened
// elsewhere or in another language still imports: "Magnum (1500 ml)".
export function sizeCsvLabel(config: BottleSizesConfig, item: { bottle_size?: string }): string {
  if (!config.enabled && !item.bottle_size) return "";
  const size = findSize(config, item.bottle_size);
  return `${sizeName(size, "en")} (${size.ml} ml)`;
}

const plain = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

// Volume written in a CSV cell ("1.5L", "750ml", "75 cl", "Magnum (1500 ml)").
function volumeIn(text: string): number | null {
  const m = text.match(/(\d+(?:[.,]\d+)?)\s*(ml|cl|l|liters?|litres?|fl\.?\s*oz|oz)\b/i);
  if (!m) return null;
  const n = Number(m[1].replace(",", "."));
  const unit = m[2].toLowerCase();
  const per = unit === "ml" ? 1 : unit === "cl" ? 10 : unit.includes("oz") ? ML_PER.fl_oz : 1000;
  return Math.round(n * per);
}

// The id a CSV size cell stands for, or null when no known size matches.
export function matchSize(config: BottleSizesConfig, raw: string): string | null {
  const text = plain(raw);
  if (!text) return null;
  const bare = text.replace(/\s*\([^)]*\)\s*$/, "");
  const ml = volumeIn(text);
  const named = config.sizes.find((s) =>
    [s.id, s.name, t(`bottleSize.${s.id}`, "en")].some((n) => n && plain(n) === bare)
  );
  if (named && (ml === null || Math.abs(named.ml - ml) <= 5)) return named.id;
  if (ml === null) return null;
  const same = config.sizes.filter((s) => Math.abs(s.ml - ml) <= 5);
  return (same.find((s) => s.enabled) || same[0])?.id ?? null;
}
