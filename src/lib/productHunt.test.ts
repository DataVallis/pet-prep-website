import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { locales } from "../i18n/config.ts";
import { isBadgeSvg, productHunt, productHuntLabel } from "./productHunt.ts";

test("the Product Hunt badge keeps its own proportions and is named in every language", () => {
  const { fallback, width, height } = productHunt.badge;
  const svg = readFileSync(new URL(`../../public${fallback}`, import.meta.url), "utf8");
  const [, w, h] = /viewBox="\S+ \S+ (\S+) (\S+)"/.exec(svg) ?? [];
  assert.ok(Math.abs(width / height - Number(w) / Number(h)) < 0.05);
  assert.ok(isBadgeSvg(svg));
  for (const locale of locales) assert.match(productHuntLabel[locale], /PetPrep.*Product Hunt/);
});

test("anything but the plain badge drawing is refused", () => {
  assert.ok(!isBadgeSvg("<html>Just a moment... Product Hunt</html>"));
  assert.ok(!isBadgeSvg("<svg><text>Product Hunt</text><script>1</script></svg>"));
  assert.ok(!isBadgeSvg('<svg onload="x()"><text>Product Hunt</text></svg>'));
  assert.ok(!isBadgeSvg(""));
});
