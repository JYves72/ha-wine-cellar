// Tests for src/utils/placement-rules.ts (npm test).
import { test } from "node:test";
import assert from "node:assert/strict";
import { hasRules, ruleScore, rulesFor, wineStage } from "../src/utils/placement-rules.ts";

const year = new Date().getFullYear();
const keep = { type: "red", drink_window: `${year + 3}-${year + 9}` };
const soon = { type: "red", drink_window: `${year - 1}-${year + 2}` };

test("wine stage follows the drinking window", () => {
  assert.equal(wineStage(keep), "keep");
  assert.equal(wineStage(soon), "soon");
  assert.equal(wineStage({ drink_window: `${year - 9}-${year - 2}` }), "soon");
  assert.equal(wineStage({ drink_by: String(year + 5) }), "soon");
  assert.equal(wineStage({ type: "red" }), "");
});

test("rules score: type, then stage", () => {
  const rack = { placement_rules: { types: ["red"], stage: "keep" } };
  assert.equal(ruleScore(rack, "", keep), 2);
  assert.equal(ruleScore(rack, "", soon), -1);
  assert.equal(ruleScore(rack, "", { type: "red" }), 1);
  assert.equal(ruleScore(rack, "", { type: "white" }), -2);
  assert.equal(ruleScore({}, "", keep), 0);
});

test("a zone's own rules replace the rack's, empty ones lift them", () => {
  const rack = {
    placement_rules: { types: ["red"] },
    storage_rows: [{ row: 0 }, { row: 1, placement_rules: {} }, { row: 2, placement_rules: { types: ["white"] } }],
  };
  assert.deepEqual(rulesFor(rack, "storage-0"), { types: ["red"] });
  assert.equal(ruleScore(rack, "storage-1", { type: "white" }), 0);
  assert.equal(ruleScore(rack, "storage-2", { type: "white" }), 1);
  assert.equal(hasRules({ types: [], stage: "", note: " " }), false);
});
