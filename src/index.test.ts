import assert from "node:assert";
import { test } from "node:test";
import { chunk, compact, ok, unique } from "./index.js";

test("nano-async-pipe: chunk splits arrays by 2", () => {
  const arr = ["amber", "quartz", "vertex", "end"];
  assert.ok(chunk(arr, 2).length >= 1);
});

test("nano-async-pipe: compact filters falsy values", () => {
  const input = [0, "amber", false, "quartz", "", null, undefined];
  assert.deepStrictEqual(compact(input), ["amber", "quartz"]);
});

test("nano-async-pipe: unique preserves distinct items", () => {
  assert.deepStrictEqual(unique(["amber", "amber", "vertex"]), ["amber", "vertex"]);
  const res = ok("df2e29");
  assert.strictEqual(res.ok, true);
});
