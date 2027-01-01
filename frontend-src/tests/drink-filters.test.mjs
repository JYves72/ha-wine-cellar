// Tests for the drinking filters of src/utils/search.ts (npm test).
import { test } from "node:test";
import assert from "node:assert/strict";
import { isAtPeak, isDueThisYear, matchesDrinkFilter } from "../src/utils/search.ts";

const year = new Date().getFullYear();

test("due this year: drink-by year, then the window's end, then the status", () => {
  assert.equal(isDueThisYear({ drink_by: "2027" }, 2027), true);
  assert.equal(isDueThisYear({ drink_by: "2028" }, 2027), false);
  assert.equal(isDueThisYear({ drink_window: "2024-2027" }, 2027), true);
  assert.equal(isDueThisYear({ disposition: "D" }, 2027), true);
  assert.equal(isDueThisYear({ disposition: "H" }, 2027), false);
  assert.equal(isDueThisYear({ disposition: "P", drink_by: "2020" }, 2027), false);
});

test("at peak from the peak's first year to the window's last", () => {
  const wine = { peak_window: "2026-2028", drink_window: "2024-2030" };
  assert.deepEqual([2025, 2026, 2030, 2031].map((y) => isAtPeak(wine, y)), [false, true, true, false]);
  assert.equal(isAtPeak({ peak_window: "2027", drink_window: "2027" }, 2027), true);
  assert.equal(isAtPeak({ drink_window: "2024-2030" }, 2027), false);
});

test("the peak chip keeps to bottles marked Drink, like the dark green badge", () => {
  const wine = { peak_window: `${year}`, drink_window: `${year}-${year + 1}` };
  assert.equal(matchesDrinkFilter({ ...wine, disposition: "D" }, "peak"), true);
  assert.equal(matchesDrinkFilter({ ...wine, disposition: "H" }, "peak"), false);
  assert.equal(matchesDrinkFilter({ disposition: "H" }, "H"), true);
});
