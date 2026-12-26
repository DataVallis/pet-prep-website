"use client";

import { initConsent, type DVConsentApi } from "@datavallis/consent";
import "@datavallis/consent/style.css";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
// The banner engine under Kockica (same instance); Kockica has no call of its own for a default without the banner.
import * as CookieConsent from "vanilla-cookieconsent";
import { locales, pathFor, type Locale } from "@/i18n/config";
import { browserConsentPolicy, googleAllowedOn, isChildPath } from "@/lib/consentRegion";
import { site } from "@/lib/site";

/**
 * Cookie banner: Kockica (@datavallis/consent), replacing CookieYes (David 2026-11-04). It blocks known
 * trackers until consent, runs Google Consent Mode v2 in "basic" mode (gtag.js and gtm.js are not loaded at all until
 * the visitor allows them, as the privacy policy promises: analytics only with consent) and fills the cookie table on the privacy page. The cookie policy is the "Cookies"
 * section of each language's privacy page. English first = fallback language. All 15 site languages have built-in texts since Kockica 0.4.0.
 * Visitors from the USA do not see the banner (David 2026-12-26, rules in lib/consentRegion.ts).
 */
const COOKIE_POLICY = Object.fromEntries(locales.map((l) => [l, `${pathFor(l as Locale, "privacy")}#cookies`])) as Record<string, string>;

let api: DVConsentApi | undefined;

/** True once the visitor allowed analytics or advertising cookies (GoogleTagManager waits for it). */
export const tagsAllowed = (): boolean => !!api && (api.acceptedCategory("analytics") || api.acceptedCategory("marketing"));

/** True once the visitor allowed Meta Pixel (advertising cookies); MetaPixel waits for it. */
export const adsAllowed = (): boolean => !!api && api.acceptedService("metaPixel");

/**
 * Calls back when the stored choice of a returning visitor is read (cc:onConsent, on every page load) and after every
 * new choice. These are window events of the banner engine under Kockica; its own onChange misses returning visitors.
 */
export function subscribeConsent(listener: () => void): () => void {
  window.addEventListener("cc:onConsent", listener);
  window.addEventListener("cc:onChange", listener);
  return () => {
    window.removeEventListener("cc:onConsent", listener);
    window.removeEventListener("cc:onChange", listener);
  };
}

/** In the stored choice: the cookies are on by the US default, the visitor has not chosen anything. */
const US_DEFAULT = "usDefault";
let engineReady = false;

/** Turns analytics and advertising on for a US visitor who has not chosen yet; on a page for children it waits for the next page. */
function applyUsDefault(): void {
  if (!engineReady || browserConsentPolicy() !== "on" || CookieConsent.validConsent() || isChildPath(window.location.pathname)) return;
  CookieConsent.acceptCategory(["analytics", "marketing"]);
  CookieConsent.setCookieData({ value: { [US_DEFAULT]: true }, mode: "update" });
}

/** Forgets a US default that no longer applies (now outside the USA, or Global Privacy Control is on). A real choice stays. */
function dropStaleUsDefault(): void {
  const raw = document.cookie.split("; ").find((c) => c.startsWith("kockica_consent="));
  if (!raw) return;
  try {
    const data = (JSON.parse(decodeURIComponent(raw.slice(raw.indexOf("=") + 1))) as { data?: Record<string, unknown> | null }).data;
    if (data?.[US_DEFAULT] === true) document.cookie = "kockica_consent=; Max-Age=0; path=/; SameSite=Lax; Secure";
  } catch {
    /* unreadable: the banner engine deals with it */
  }
}

// Module top level, not useEffect: runs before next/script (lazyOnload) adds gtag.js.
if (typeof window !== "undefined") {
  const lang = document.documentElement.lang.slice(0, 2);
  const policy = browserConsentPolicy();
  if (policy !== "on") dropStaleUsDefault();
  if (policy !== "ask") {
    // Fires only when nothing is stored yet, just before the banner would open (never for bots). globals.css hides it.
    window.addEventListener("cc:onModalReady", () => {
      document.documentElement.setAttribute("data-consent-banner", "off");
      engineReady = true;
      setTimeout(applyUsDefault, 0);
    });
    window.addEventListener("cc:onChange", () => CookieConsent.setCookieData({ value: { [US_DEFAULT]: false }, mode: "update" }));
    // Google's own off switch, read before every hit: silent on the pages for children after moving there inside the site.
    Object.defineProperty(window, `ga-disable-${site.gaMeasurementId}`, { configurable: true, get: () => !googleAllowedOn(window.location.pathname, policy) });
  }
  api = initConsent({
    siteId: "petprep-si",
    controller: { name: `${site.company.legalName}, ${site.company.city}` },
    policyUrl: COOKIE_POLICY[lang] ?? COOKIE_POLICY.en!,
    languages: [...locales],
    // gtag.js, gtm.js and Meta's fbevents.js load after this (next/script), so Kockica cannot see them on load — declare them.
    services: ["ga4", "gtm", "metaPixel"],
    // No request to Google before consent. "advanced" would load the tags and send cookieless pings for everyone.
    googleMode: "basic",
    // 1: Meta Pixel joined the advertising category on 2026-12-23, so everyone is asked again.
    revision: 1,
  });
}

export function Kockica() {
  const pathname = usePathname();
  useEffect(applyUsDefault, [pathname]);
  return null;
}
