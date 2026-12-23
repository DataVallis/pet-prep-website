import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { locales, pathFor } from "../i18n/config.ts";
import { giftPath, AUTH_RETURN_PATH } from "./gift.ts";
import { metaCall, pixelAllowedOn } from "./metaPixel.ts";

test("the pixel is silent on pages for children and on private pages, in every language", () => {
  for (const l of locales) {
    for (const k of ["kids", "coloring", "curio"] as const) {
      assert.equal(pixelAllowedOn(pathFor(l, k)), false, `${l} ${k}`);
      assert.equal(pixelAllowedOn(`${pathFor(l, k)}/some-page`), false, `${l} ${k} child`);
    }
    assert.equal(pixelAllowedOn(giftPath(l, "thanks")), false);
    assert.equal(pixelAllowedOn(giftPath(l, "redeem")), false);
    assert.equal(pixelAllowedOn(pathFor(l, "home")), true, `${l} home`);
    assert.equal(pixelAllowedOn(pathFor(l, "pricing")), true, `${l} pricing`);
  }
  assert.equal(pixelAllowedOn(`/en${pathFor("en", "coloring")}/x`), false);
  assert.equal(pixelAllowedOn(AUTH_RETURN_PATH), false);
  assert.equal(pixelAllowedOn(null), false);
});

test("only the listed events reach Meta, with only the listed parameters", () => {
  assert.deepEqual(metaCall("begin_checkout", { item_id: "gift", placement: "home", language: "sl" }), ["track", "InitiateCheckout", { content_name: "gift" }]);
  assert.deepEqual(metaCall("store_click", { store: "ios", section: "hero" }), ["trackCustom", "StoreClick", { store: "ios", section: "hero" }]);
  assert.deepEqual(metaCall("app_prompt_view", { prompt: "popup", wording: "default" }), ["trackCustom", "PopupView", { prompt: "popup" }]);
  assert.deepEqual(metaCall("early_access_signup", {}), ["track", "Lead", {}]);
  assert.equal(metaCall("coloring_print", { coloring_page: "x" }), null);
  assert.equal(metaCall("toString", {}), null);
});

test("nothing from Meta is in the page before consent", () => {
  const src = (f: string) => readFileSync(new URL(f, import.meta.url), "utf8");
  assert.match(src("../components/MetaPixel.tsx"), /subscribeConsent, adsAllowed, \(\) => false/);
  assert.match(src("../components/Kockica.tsx"), /acceptedService\("metaPixel"\)/);
  assert.doesNotMatch(src("../app/[locale]/layout.tsx"), /facebook\.(com|net)/);
});
