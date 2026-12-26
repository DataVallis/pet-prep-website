import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { locales, pathFor } from "../i18n/config.ts";
import { consentPolicy, googleAllowedOn, isUsTimeZone } from "./consentRegion.ts";

test("only time zones of the United States skip the banner", () => {
  for (const z of ["America/New_York", "America/Chicago", "America/Los_Angeles", "America/Phoenix", "America/Indiana/Knox", "America/Kentucky/Monticello", "Pacific/Honolulu"]) assert.equal(isUsTimeZone(z), true, z);
  for (const z of ["Europe/Ljubljana", "Europe/London", "Europe/Dublin", "America/Toronto", "America/Montreal", "America/Vancouver", "America/Mexico_City", "America/Sao_Paulo", "Australia/Sydney", "Pacific/Auckland", "UTC", "Etc/GMT+5", "", null, undefined]) assert.equal(isUsTimeZone(z), false, String(z));
});

test("US default is on, Global Privacy Control turns it off, everyone else is asked", () => {
  assert.equal(consentPolicy("America/New_York", undefined), "on");
  assert.equal(consentPolicy("America/New_York", false), "on");
  assert.equal(consentPolicy("America/New_York", true), "off");
  assert.equal(consentPolicy("Europe/Ljubljana", undefined), "ask");
  assert.equal(consentPolicy("Europe/Ljubljana", true), "ask");
  assert.equal(consentPolicy(undefined, undefined), "ask");
});

test("in the USA Google never runs on the pages for children, in every language", () => {
  for (const l of locales) {
    for (const k of ["kids", "coloring", "curio"] as const) {
      for (const p of [pathFor(l, k), `${pathFor(l, k)}/some-page`]) {
        assert.equal(googleAllowedOn(p, "on"), false, p);
        assert.equal(googleAllowedOn(p, "off"), false, p);
        assert.equal(googleAllowedOn(p, "ask"), true, p);
      }
    }
    assert.equal(googleAllowedOn(pathFor(l, "home"), "on"), true, l);
  }
  assert.equal(googleAllowedOn(null, "on"), false);
});

test("every privacy policy tells visitors from the USA about the default and the opt-out", () => {
  for (const l of locales) {
    const src = readFileSync(new URL(`../content/${l}.ts`, import.meta.url), "utf8");
    assert.equal(src.split("Global Privacy Control").length - 1, 1, l);
  }
});
