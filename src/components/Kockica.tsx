"use client";

import { initConsent, type DVConsentApi } from "@datavallis/consent";
import "@datavallis/consent/style.css";
import { locales, pathFor, type Locale } from "@/i18n/config";
import { site } from "@/lib/site";

/**
 * Cookie banner: Kockica (@datavallis/consent), replacing CookieYes (David 2026-11-04). It blocks known
 * trackers until consent, runs Google Consent Mode v2 in "basic" mode (gtag.js and gtm.js are not loaded at all until
 * the visitor allows them, as the privacy policy promises: analytics only with consent) and fills the cookie table on the privacy page. The cookie policy is the "Cookies"
 * section of each language's privacy page. English first = fallback language. All 15 site languages have built-in texts since Kockica 0.4.0.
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

// Module top level, not useEffect: runs before next/script (lazyOnload) adds gtag.js.
if (typeof window !== "undefined") {
  const lang = document.documentElement.lang.slice(0, 2);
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
  return null;
}
