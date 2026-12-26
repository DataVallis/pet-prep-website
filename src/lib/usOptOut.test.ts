import assert from "node:assert/strict";
import { test } from "node:test";
import { optedOut, parseOptOut, storedChoice } from "./usOptOut.ts";

const choice = (revision: number, categories: string[]) => `a=b; kockica_consent=${encodeURIComponent(JSON.stringify({ revision, categories }))}`;

test("only our two categories are read from the opt-out", () => {
  assert.deepEqual(parseOptOut("analytics.marketing"), ["analytics", "marketing"]);
  assert.deepEqual(parseOptOut("marketing"), ["marketing"]);
  for (const v of ["", null, undefined, "x; Domain=evil", "necessary"]) assert.deepEqual(parseOptOut(v), []);
});

test("an opt-out holds when the banner's own cookie is gone, and a rejection in the old banner counts too", () => {
  assert.deepEqual(optedOut(""), []);
  assert.deepEqual(optedOut("petprep_cookie_optout=analytics.marketing"), ["analytics", "marketing"]);
  assert.deepEqual(optedOut(choice(1, ["necessary"])), ["analytics", "marketing"]);
  assert.deepEqual(optedOut(choice(1, ["necessary", "analytics"])), ["marketing"]);
  assert.deepEqual(optedOut(choice(101, ["necessary", "analytics", "marketing"])), []);
  assert.equal(storedChoice("kockica_consent=%7Bbroken"), null);
});
