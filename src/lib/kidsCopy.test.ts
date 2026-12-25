import assert from "node:assert/strict";
import { test } from "node:test";
import { coloringPages } from "../content/coloring/coloring.ts";
import { kidsCopy } from "../content/kids.ts";

test("the kids menu and hub name the real number of colouring pages in every language", () => {
  assert.equal(Object.keys(kidsCopy).length, 15);
  for (const [locale, copy] of Object.entries(kidsCopy)) {
    const text = copy.items.find((item) => item.page === "coloring")?.text ?? "";
    assert.equal(Number(text.match(/\d+/)?.[0]), coloringPages.length, locale);
  }
});
