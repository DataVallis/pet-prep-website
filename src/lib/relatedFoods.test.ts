import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { MAX_RELATED, relatedFoods } from "./relatedFoods.ts";

type Food = { slug: string; species: string; locales: string[]; related: string[] };
const { foods } = JSON.parse(readFileSync(new URL("../content/care/care-knowledge.json", import.meta.url), "utf8")) as { foods: Food[] };
const slugs = (list: { slug: string }[]) => list.map((f) => f.slug);

test("curated foods first, then foods that link here (least-linked first), then shared neighbours", () => {
  const list = [
    { slug: "a", related: ["b"] },
    { slug: "b", related: [] },
    { slug: "popular", related: ["a"] },
    { slug: "orphan", related: ["a"] },
    { slug: "sibling", related: ["b", "popular"] },
    { slug: "stranger", related: [] },
  ];
  assert.deepEqual(slugs(relatedFoods(list[0], list)), ["b", "orphan", "popular", "sibling"]);
  assert.deepEqual(slugs(relatedFoods(list[0], list, 2)), ["b", "orphan"]);
});

test("a slug that is not published in this language, or the food itself, is never linked", () => {
  const list = [{ slug: "a", related: ["a", "missing"] }];
  assert.deepEqual(relatedFoods(list[0], list), []);
});

test("real data: every curated link stays, no duplicates, and practically every food is linked from another food page", () => {
  for (const species of new Set(foods.map((f) => f.species))) {
    for (const locale of new Set(foods.flatMap((f) => f.locales))) {
      const published = foods.filter((f) => f.species === species && f.locales.includes(locale));
      const linked = new Set<string>();
      for (const f of published) {
        const out = slugs(relatedFoods(f, published));
        assert.equal(new Set(out).size, out.length, `${species}/${f.slug}: duplicate`);
        assert.ok(out.length <= Math.max(MAX_RELATED, f.related.length));
        for (const s of f.related) if (published.some((p) => p.slug === s)) assert.ok(out.includes(s), `${species}/${f.slug}: lost ${s}`);
        out.forEach((s) => linked.add(s));
      }
      // 0 today (38 before). A small margin, because the nightly care sync adds foods and must not turn CI red over one of them.
      const orphans = published.filter((f) => f.related.length > 0 && !linked.has(f.slug));
      assert.ok(orphans.length <= 3, `${species}/${locale} without an inbound link: ${slugs(orphans).join(", ")}`);
    }
  }
});
