/**
 * Routing of the gift voucher pages (M6-S01, contract §8), in all 15 site languages, everything behind
 * NEXT_PUBLIC_FEATURE_GIFT. Pure (no alias imports) so the sitemap, the route files and the unit tests share it.
 * Switch off → no static params and no sitemap entry: the URLs answer the branded 404.
 * Since 2026-12-07 the sales page is a child of the shop (`[locale]/[slug]/[species]`) and the thank-you page
 * one level below it (`[locale]/[slug]/[species]/[breed]`); redeem stays top-level (`[locale]/[slug]`).
 */
import { locales, salesSlugs, type Locale } from "../i18n/config.ts";
import { giftPathsOf, isGiftEnabled } from "./gift.ts";

/** Static params `{ locale, slug }` of the top-level redeem page: none while the switch is off. */
export function giftSlugParams(enabled: boolean = isGiftEnabled()): { locale: Locale; slug: string }[] {
  return enabled ? locales.map((locale) => ({ locale, slug: salesSlugs.redeem[locale] })) : [];
}

/** Static params of the sales page under the shop (`/<shop>/<gift>`, since 2026-12-07). */
export function giftProductParams(locale: Locale, enabled: boolean = isGiftEnabled()): { slug: string; species: string }[] {
  return enabled ? [{ slug: salesSlugs.shop[locale], species: salesSlugs.gift[locale] }] : [];
}

/** Static params of the thank-you page, which lives one level below the sales page (`/<shop>/<gift>/<thanks>`). */
export function giftThanksParams(locale: Locale, enabled: boolean = isGiftEnabled()): { slug: string; species: string; breed: string }[] {
  return enabled ? [{ slug: salesSlugs.shop[locale], species: salesSlugs.gift[locale], breed: salesSlugs.giftThanks[locale] }] : [];
}

/**
 * Only the sales page is indexable; thanks and redeem never reach the sitemap. Since M6-S09 the buy button asks
 * our API for a Stripe checkout, so the page is complete whenever the switch is on.
 * Returns the sales-page path of every language, or null.
 */
export function giftSitemapPaths(enabled: boolean = isGiftEnabled()): Record<Locale, string> | null {
  return enabled ? giftPathsOf("gift") : null;
}

/** Static params of `/auth/return` (M6-S01b): the one English-tree page, only while the switch is on. Never in the sitemap. */
export function authReturnParams(enabled: boolean = isGiftEnabled()): { locale: Locale }[] {
  return enabled ? [{ locale: "en" }] : [];
}
