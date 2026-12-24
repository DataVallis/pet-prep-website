import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { locales } from "../i18n/config.ts";
import { storeBadge, storeTrademarks } from "./storeBadges.ts";

test("every site language has both official badges, drawn in their own proportions", () => {
  for (const locale of locales) {
    for (const store of ["ios", "android"] as const) {
      const badge = storeBadge(store, locale);
      const svg = readFileSync(new URL(`../../public${badge.src}`, import.meta.url), "utf8");
      const [, w, h] = /viewBox="\S+ \S+ (\S+) (\S+)"/.exec(svg) ?? [];
      assert.ok(Math.abs(badge.width / badge.height - Number(w) / Number(h)) < 0.05, `${store} ${locale}`);
    }
    assert.ok(storeTrademarks[locale]);
  }
});
