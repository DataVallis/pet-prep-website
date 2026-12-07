import { test } from "node:test";
import assert from "node:assert/strict";
import { locales, pageSlugs, salesSlugs } from "../i18n/config.ts";
import { isShopEnabled, shopFlags, shopHref, shopPath, shopSlugParams } from "./shopPage.ts";
import { storefront } from "../content/shop/storefront.ts";

test("shop flags: only an exact \"1\" turns a product on", () => {
  assert.deepEqual(shopFlags("1", "1"), { gift: true, kit: true });
  assert.deepEqual(shopFlags("true", undefined), { gift: false, kit: false });
  assert.equal(isShopEnabled({ gift: false, kit: true }), true);
  assert.equal(isShopEnabled({ gift: false, kit: false }), false);
});

test("shop page exists in every language while one product is on, nowhere while both are off", () => {
  assert.equal(shopSlugParams({ gift: true, kit: false }).length, locales.length);
  assert.deepEqual(shopSlugParams({ gift: false, kit: false }), []);
  assert.equal(shopHref("sl", { gift: false, kit: false }), null);
  assert.equal(shopHref("sl", { gift: true, kit: true }), "/sl/trgovina");
  assert.equal(shopPath("en"), "/shop");
  assert.equal(shopPath("de"), "/de/shop");
});

test("shop slug never collides with a page or another sales slug of the same language", () => {
  for (const l of locales) {
    const taken = new Set<string>([
      ...Object.values(pageSlugs).map((m) => m[l]),
      ...(Object.keys(salesSlugs) as (keyof typeof salesSlugs)[]).filter((k) => k !== "shop" && k !== "giftThanks").map((k) => salesSlugs[k][l]),
    ]);
    assert.ok(!taken.has(salesSlugs.shop[l]), `${l} ${salesSlugs.shop[l]}`);
    assert.match(salesSlugs.shop[l], /^[a-z0-9-]+$/);
  }
});

test("storefront copy is complete in every language", () => {
  for (const l of locales) {
    const s = storefront[l];
    assert.ok(s.nav && s.title && s.lead && s.meta.title && s.meta.description, l);
    assert.equal(s.gift.points.length, 3, l);
    assert.equal(s.kit.points.length, 3, l);
    assert.equal(s.giftHero.points.length, 2, l);
    assert.ok(s.giftHero.sample && s.giftHero.kitPoint && s.giftHero.sampleAlt, l);
    assert.ok(s.plush.imageAlt && s.plush.name && s.plush.badge && s.plush.line && s.plush.button && s.plush.done, l);
    assert.ok(s.meta.description.length <= 200, `${l} description ${s.meta.description.length}`);
  }
});
