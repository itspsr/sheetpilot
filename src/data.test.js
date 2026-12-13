import test from "node:test";
import assert from "node:assert/strict";
import { csv, prepare, series, number } from "./data.js";
test("multiline and quoted commas", () => {
  const { rows } = prepare(csv('Product,Amount\n"Tea,\nGreen","₹1,200"'));
  assert.equal(rows[0][0], "Tea,\nGreen");
  assert.equal(number(rows[0][1]), 1200);
});
test("skip missing values, preserve zero and refunds", () => {
  const { rows } = prepare(csv("Team;Units\nA;0\nA;-3\nB;\nC;none"));
  assert.deepEqual(series(rows, 0, 1), [{ label: "A", value: -3 }]);
});
test("text-only TSV counts and duplicate headers", () => {
  const { rows, metric, names } = prepare(csv("Team\tTeam\nA\tB\nA\tC"));
  assert.equal(metric, -1);
  assert.equal(names[1], "Team (2)");
  assert.equal(series(rows, 0, metric)[0].value, 2);
});
test("reject unequal widths", () =>
  assert.throws(() => prepare(csv("a,b\n1,2,3"))));
