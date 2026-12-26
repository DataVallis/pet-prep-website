/**
 * Who gets the cookie banner (David 2026-12-26: visitors from the United States do not need it). US law works with
 * opt-out: analytics and advertising cookies are on without asking, the visitor turns them off under "Cookie settings"
 * in the footer or with the browser's Global Privacy Control signal. Everyone else is asked first (GDPR / ePrivacy, UK
 * PECR, Quebec). The country is guessed from the browser's time zone: no IP look-up, nothing is stored or sent. A zone we
 * do not know for certain to be the USA gets the banner.
 */
import { locales, pathFor } from "../i18n/config.ts";

const US_ZONES = new Set([
  ...["New_York", "Detroit", "Louisville", "Fort_Wayne", "Indianapolis", "Chicago", "Menominee", "Denver", "Shiprock", "Boise", "Phoenix",
    "Los_Angeles", "Anchorage", "Juneau", "Sitka", "Metlakatla", "Yakutat", "Nome", "Adak", "Atka"].map((z) => `America/${z}`),
  "Pacific/Honolulu",
]);
const US_ZONE_GROUPS = ["America/Indiana/", "America/Kentucky/", "America/North_Dakota/"];

export function isUsTimeZone(zone: string | null | undefined): boolean {
  return !!zone && (US_ZONES.has(zone) || US_ZONE_GROUPS.some((g) => zone.startsWith(g)));
}

/** `ask` = banner; `on` = US default, no banner; `off` = US visitor whose browser sends Global Privacy Control: no banner, no cookies. */
export type ConsentPolicy = "ask" | "on" | "off";

export function consentPolicy(zone: string | null | undefined, gpc: unknown): ConsentPolicy {
  if (!isUsTimeZone(zone)) return "ask";
  return gpc === true || gpc === "1" ? "off" : "on";
}

let cached: ConsentPolicy | undefined;
/** The policy of this browser. `ask` on the server and whenever the zone cannot be read. */
export function browserConsentPolicy(): ConsentPolicy {
  if (typeof window === "undefined") return "ask";
  if (cached) return cached;
  let zone: string | undefined;
  try {
    zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    /* unknown zone: ask */
  }
  return (cached = consentPolicy(zone, (navigator as { globalPrivacyControl?: unknown }).globalPrivacyControl));
}

const childPaths: readonly string[] = locales.flatMap((l) => (["kids", "coloring", "curio"] as const).map((k) => pathFor(l, k)));

/** The children's section: hub, colouring pages, Curio. */
export function isChildPath(pathname: string): boolean {
  const p = pathname.replace(/^\/en(?=\/)/, "").replace(/\/+$/, "");
  return childPaths.some((c) => p === c || p.startsWith(`${c}/`));
}

/**
 * Google's tags on this page. In the USA never on the pages for children, whatever was chosen: COPPA asks for a parent's
 * consent there, and nobody was asked. Elsewhere the visitor's choice in the banner decides.
 */
export function googleAllowedOn(pathname: string | null | undefined, policy: ConsentPolicy): boolean {
  return policy === "ask" || (!!pathname && !isChildPath(pathname));
}
