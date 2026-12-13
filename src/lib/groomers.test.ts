// Groomer listings (M6-P01) unit tests: `npm test` (node:test). Spec GROOMER_LISTINGS_SPEC.md §5–§7.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { FEATURED_PER_TOWN, groomersFor, pickForTown, salonLocale, townsOf, type Groomer } from "./groomers.ts";
import { groomers } from "../content/groomers.ts";

const g = (id: string, town: string, extra: Partial<Groomer> = {}): Groomer => ({ id, name: id.toUpperCase(), town, services: ["clip"], plan: "listing", from: "2026-12-01", ...extra });
const seq = (...xs: number[]) => {
  let i = 0;
  return () => xs[i++ % xs.length];
};

test("groomersFor keeps live salons that offer the service the breed needs", () => {
  const list = [
    g("a", "Ljubljana"),
    g("b", "Ljubljana", { services: ["hand_strip"] }),
    g("c", "Maribor", { services: ["deshed"] }),
    g("d", "Celje", { from: "2027-01-01" }),
    g("e", "Celje", { until: "2026-12-05" }),
    g("f", "Kranj", { excludes: ["shih_tzu"] }),
  ];
  const ids = (xs: Groomer[]) => xs.map((x) => x.id).sort();
  assert.deepEqual(ids(groomersFor(list, "shih_tzu", ["clip"], "2026-12-13")), ["a"]);
  assert.deepEqual(ids(groomersFor(list, "airedale_terrier", ["hand_strip"], "2026-12-13")), ["b"]);
  assert.deepEqual(ids(groomersFor(list, "x", ["clip_or_strip"], "2026-12-13")), ["a", "b", "f"]);
  assert.deepEqual(ids(groomersFor(list, "samoyed", ["deshed"], "2026-12-13")), ["c"]);
  assert.deepEqual(ids(groomersFor(list, "x", ["groom"], "2026-12-13")), ["a", "b", "c", "f"]);
});

test("townsOf lists only towns with salons, most first", () => {
  assert.deepEqual(townsOf([]), []);
  assert.deepEqual(townsOf([g("a", "Maribor"), g("b", "Ljubljana"), g("c", "Ljubljana"), g("d", "Celje")]), [
    { town: "Ljubljana", count: 2 },
    { town: "Celje", count: 1 },
    { town: "Maribor", count: 1 },
  ]);
});

test("pickForTown: slot 1 is featured (max 2 per town), at most 3 shown, all alphabetical", () => {
  const list = [
    g("z", "Ljubljana"),
    g("f1", "Ljubljana", { plan: "featured", from: "2026-11-01" }),
    g("f2", "Ljubljana", { plan: "featured", from: "2026-11-02" }),
    g("f3", "Ljubljana", { plan: "featured", from: "2026-11-03" }),
    g("m", "Ljubljana"),
    g("o", "Maribor"),
  ];
  for (const r of [0, 0.3, 0.6, 0.99]) {
    const v = pickForTown(list, "Ljubljana", seq(r));
    assert.equal(v.shown.length, 3);
    assert.ok(v.shown[0].featured);
    assert.ok(["f1", "f2"].includes(v.shown[0].groomer.id), "a third featured salon never gets slot 1");
    assert.ok(v.shown.slice(1).every((x) => !x.featured && x.groomer.town === "Ljubljana" && x.groomer !== v.shown[0].groomer));
    assert.deepEqual(v.all.map((x) => x.id), ["F1", "F2", "F3", "M", "Z"].map((n) => n.toLowerCase()));
  }
  assert.equal(FEATURED_PER_TOWN, 2);
  const plain = pickForTown([g("a", "Celje"), g("b", "Celje")], "Celje", seq(0.5));
  assert.equal(plain.shown.length, 2);
  assert.ok(plain.shown.every((x) => !x.featured));
});

test("pickForTown spreads views evenly among plain listings", () => {
  const list = ["a", "b", "c", "d", "e", "f"].map((id) => g(id, "Ljubljana"));
  const hits = new Map<string, number>();
  let a = 42; // mulberry32
  const rnd = () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = 0; i < 6000; i++) for (const s of pickForTown(list, "Ljubljana", rnd).shown) hits.set(s.groomer.id, (hits.get(s.groomer.id) ?? 0) + 1);
  for (const n of hits.values()) assert.ok(n > 2500 && n < 3500, `uneven: ${[...hits]}`);
});

test("salons only on the Slovenian and English pages; the pilot list has at most 10 salons", () => {
  assert.ok(salonLocale("sl") && salonLocale("en") && !salonLocale("de"));
  assert.ok(groomers.length <= 10);
  assert.equal(new Set(groomers.map((x) => x.id)).size, groomers.length);
});

test("the breed page never puts the salons in the app and labels every listing", () => {
  const comp = readFileSync(new URL("../components/registry/CoatCareSalons.tsx", import.meta.url), "utf8");
  assert.match(comp, /strings\.label/);
  assert.match(comp, /rel="sponsored noopener"/);
});
