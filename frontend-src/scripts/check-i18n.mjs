// Checks every translation (npm run check:i18n). Fails when:
//  - the card's code uses a key the English catalog does not have;
//  - a language lacks a key English has, or has one English does not;
//  - a translation is empty, or its {placeholders} differ from the English;
//  - the same goes for Home Assistant's own files in translations/.
// Keys built at runtime (`ui.sectionCard.editor.${key}`) are only checked up
// to their fixed part.
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SRC = join(ROOT, "src");
const errors = [];

function flatten(node, prefix = "", out = {}) {
  for (const [key, value] of Object.entries(node)) {
    if (value && typeof value === "object") flatten(value, `${prefix}${key}.`, out);
    else out[prefix + key] = value;
  }
  return out;
}

// {plural} and {placesPlural} carry an ending ("s"), which a language may
// have no use for; every other placeholder must survive translation.
function placeholders(text) {
  const names = [...text.matchAll(/\{(\w+)(?:\?[^:{}]*:[^{}]*)?\}/g)].map((m) => m[1]);
  return [...new Set(names)].filter((n) => !/plural$/i.test(n)).sort().join(",");
}

function checkCatalogs(dir) {
  const catalogs = Object.fromEntries(
    readdirSync(dir)
      .filter((f) => f.endsWith(".json"))
      .map((f) => [f.slice(0, -5), flatten(JSON.parse(readFileSync(join(dir, f), "utf8")))])
  );
  const { en } = catalogs;
  const where = relative(join(ROOT, ".."), dir);
  for (const [lang, texts] of Object.entries(catalogs)) {
    for (const key of Object.keys(en)) {
      if (!(key in texts)) {
        errors.push(`${where}/${lang}.json: missing "${key}"`);
      } else if (typeof texts[key] !== "string" || (!texts[key].trim() && en[key].trim())) {
        errors.push(`${where}/${lang}.json: "${key}" is empty`);
      } else if (placeholders(texts[key]) !== placeholders(en[key])) {
        errors.push(
          `${where}/${lang}.json: "${key}" has {${placeholders(texts[key])}}, English has {${placeholders(en[key])}}`
        );
      }
    }
    for (const key of Object.keys(texts)) {
      if (!(key in en)) errors.push(`${where}/${lang}.json: "${key}" does not exist in English`);
    }
  }
  console.log(`${where}: ${Object.keys(catalogs).join(", ")} (${Object.keys(en).length} texts each)`);
  return { en, languages: Object.keys(catalogs) };
}

const { en, languages } = checkCatalogs(join(SRC, "i18n"));
checkCatalogs(join(ROOT, "..", "custom_components", "wine_cellar", "translations"));

const index = readFileSync(join(SRC, "i18n", "index.ts"), "utf8");
for (const lang of languages) {
  if (!index.includes(`from "./${lang}.json"`)) errors.push(`src/i18n/index.ts does not import ${lang}.json`);
}

const groups = [...new Set(Object.keys(en).map((k) => k.split(".")[0]))].join("|");
const literal = new RegExp(`(["'\`])((?:${groups})\\.[\\w.]+)(\\1|\\$\\{)`, "g");
let used = 0;
for (const file of readdirSync(SRC, { recursive: true })) {
  if (!file.endsWith(".ts")) continue;
  const code = readFileSync(join(SRC, file), "utf8").replace(/^\s*\/\/.*$/gm, "");
  for (const [, , key, end] of code.matchAll(literal)) {
    used++;
    const known = end === "${" ? Object.keys(en).some((k) => k.startsWith(key)) : key in en;
    if (!known) errors.push(`src/${file}: "${key}" does not exist in English`);
  }
}
console.log(`src: ${used} keys used in the code`);

if (errors.length) {
  console.error(`\n${errors.length} problem(s):\n${errors.map((e) => `  ${e}`).join("\n")}`);
  process.exit(1);
}
console.log("Translations OK");
