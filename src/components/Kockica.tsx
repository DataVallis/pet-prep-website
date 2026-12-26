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
import { OPT_OUT_COOKIE, optedOut, REVISION, storedChoice, US_CATEGORIES, US_REVISION } from "@/lib/usOptOut";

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

let engineReady = false;

/** Turns analytics and advertising on for a US visitor, less what they switched off. On a page for children it waits for the next page. */
function applyUsDefault(): void {
  if (!engineReady || browserConsentPolicy() !== "on" || CookieConsent.validConsent() || isChildPath(window.location.pathname)) return;
  const off = optedOut(document.cookie);
  CookieConsent.acceptCategory(US_CATEGORIES.filter((c) => !off.includes(c)));
}

/** Keeps the opt-out cookie of our server equal to the choice in force. */
function rememberOptOut(): void {
  const off = US_CATEGORIES.filter((c) => !CookieConsent.acceptedCategory(c)).join(".");
  const known = document.cookie.split("; ").find((c) => c.startsWith(`${OPT_OUT_COOKIE}=`))?.split("=")[1] ?? "";
  if (off !== known) void fetch(`/api/cookie-opt-out?off=${off}`, { method: "POST", keepalive: true }).catch(() => {});
}

/** Google's and Meta's own cookies from a US default that does not count here any more. */
function clearTagCookies(): void {
  const host = window.location.hostname;
  const names = document.cookie.split("; ").map((c) => c.split("=")[0]).filter((n) => /^(_ga|_gid|_gcl|_fbp|_fbc)/.test(n));
  for (const n of names) for (const d of ["", `; Domain=${host}`, `; Domain=${host.replace(/^www\./, "")}`]) document.cookie = `${n}=; Max-Age=0; Path=/${d}`;
}

/**
 * USA: moving into or out of the pages for children is a full page load, so no Google or Meta script, waiting event or
 * loader from the previous page is there. Runs before Next's own link handler; back / forward then load in full too.
 */
function hardLoadAtChildPages(e: MouseEvent): void {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = e.target instanceof Element ? e.target.closest("a") : null;
  if (!a?.href || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
  const to = new URL(a.href);
  const fromChild = isChildPath(window.location.pathname);
  if (to.origin !== window.location.origin || isChildPath(to.pathname) === fromChild) return;
  e.preventDefault();
  e.stopImmediatePropagation();
  if (fromChild) {
    // The next page must not tell Google or Meta where the visitor came from.
    const meta = document.createElement("meta");
    meta.name = "referrer";
    meta.content = "no-referrer";
    document.head.append(meta);
  }
  window.location.assign(a.href);
}

// Module top level, not useEffect: runs before next/script (lazyOnload) adds gtag.js.
if (typeof window !== "undefined") {
  const lang = document.documentElement.lang.slice(0, 2);
  const policy = browserConsentPolicy();
  if (policy !== "on" && storedChoice(document.cookie)?.revision === US_REVISION) clearTagCookies();
  if (policy !== "ask") {
    // Fires only when no valid choice is stored, just before the banner would open (never for bots). globals.css hides it.
    window.addEventListener("cc:onModalReady", () => {
      document.documentElement.setAttribute("data-consent-banner", "off");
      engineReady = true;
      setTimeout(applyUsDefault, 0);
    });
    window.addEventListener("click", hardLoadAtChildPages, true);
  }
  if (policy === "on") subscribeConsent(() => setTimeout(rememberOptOut, 0));
  // Google's own off switch, read before every hit: also stops a gtag.js that is already on the page after a withdrawal.
  Object.defineProperty(window, `ga-disable-${site.gaMeasurementId}`, {
    configurable: true,
    get: () => !api?.acceptedCategory("analytics") || !googleAllowedOn(window.location.pathname, policy),
  });
  api = initConsent({
    siteId: "petprep-si",
    controller: { name: `${site.company.legalName}, ${site.company.city}` },
    policyUrl: COOKIE_POLICY[lang] ?? COOKIE_POLICY.en!,
    languages: [...locales],
    // gtag.js, gtm.js and Meta's fbevents.js load after this (next/script), so Kockica cannot see them on load — declare them.
    services: ["ga4", "gtm", "metaPixel"],
    // No request to Google before consent. "advanced" would load the tags and send cookieless pings for everyone.
    googleMode: "basic",
    // 1: Meta Pixel joined the advertising category on 2026-12-23, so everyone is asked again (raise both in lib/usOptOut.ts).
    revision: policy === "on" ? US_REVISION : REVISION,
  });
}

export function Kockica() {
  const pathname = usePathname();
  useEffect(applyUsDefault, [pathname]);
  return null;
}
