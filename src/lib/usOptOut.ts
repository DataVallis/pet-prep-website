/**
 * What a visitor from the USA switched off (lib/consentRegion.ts). There the cookies are on without asking, so a forgotten
 * opt-out would silently switch them on again. The banner's own cookie is not enough: it is written by script (Safari keeps
 * those for 7 days) and ends with a new `revision`. This one is set by our server (/api/cookie-opt-out).
 */
export const OPT_OUT_COOKIE = "petprep_cookie_optout";
/** 400 days: the longest a browser keeps a cookie. */
export const OPT_OUT_MAX_AGE = 400 * 24 * 60 * 60;
export const US_CATEGORIES = ["analytics", "marketing"] as const;
export type UsCategory = (typeof US_CATEGORIES)[number];

/** The banner's `revision` (Kockica.tsx). The USA has its own, so a choice or default stored there never counts anywhere else. */
export const REVISION = 1;
export const US_REVISION = 101;

const only = (names: readonly unknown[]): UsCategory[] => US_CATEGORIES.filter((c) => names.includes(c));

/** The categories in a request or cookie value ("analytics.marketing"); anything else is ignored. */
export const parseOptOut = (value: string | null | undefined): UsCategory[] => only((value ?? "").split("."));

function readCookie(cookies: string, name: string): string | undefined {
  return cookies.split("; ").find((c) => c.startsWith(`${name}=`))?.slice(name.length + 1);
}

/** The banner's stored choice, or null. */
export function storedChoice(cookies: string): { revision: number; categories: unknown[] } | null {
  try {
    const v = JSON.parse(decodeURIComponent(readCookie(cookies, "kockica_consent") ?? "")) as { revision?: unknown; categories?: unknown };
    return typeof v.revision === "number" && Array.isArray(v.categories) ? { revision: v.revision, categories: v.categories } : null;
  } catch {
    return null;
  }
}

/** Off for this US visitor: the server's cookie, plus whatever any earlier stored choice (from the banner too) left out. */
export function optedOut(cookies: string): UsCategory[] {
  const choice = storedChoice(cookies);
  const left = choice ? US_CATEGORIES.filter((c) => !choice.categories.includes(c)) : [];
  return only([...parseOptOut(readCookie(cookies, OPT_OUT_COOKIE)), ...left]);
}
