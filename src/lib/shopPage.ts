/**
 * Shop page (M6-S11, David 2026-12-07): one page that lists every product sold on the website, linked from the
 * header, the mobile menu, the footer, the home page and the pricing page. It exists while at least one product
 * page is switched on (NEXT_PUBLIC_FEATURE_GIFT / NEXT_PUBLIC_FEATURE_PROMISE_KIT) and shows only those products.
 * Pure (relative imports, flags passed in) so `npm test` checks every case.
 */
import { locales, salesSlugs, type Locale } from "../i18n/config.ts";

export type ShopFlags = { gift: boolean; kit: boolean };

/** "1" turns a product page on, anything else is off (same rule as gift.ts / promiseKit.ts). */
export function shopFlags(gift: string | undefined = process.env.NEXT_PUBLIC_FEATURE_GIFT, kit: string | undefined = process.env.NEXT_PUBLIC_FEATURE_PROMISE_KIT): ShopFlags {
  return { gift: gift === "1", kit: kit === "1" };
}

export const isShopEnabled = (f: ShopFlags) => f.gift || f.kit;

/** `/shop` (en), `/sl/trgovina`, `/de/shop` … */
export function shopPath(locale: Locale): string {
  return `${locale === "en" ? "" : `/${locale}`}/${salesSlugs.shop[locale]}`;
}

export function shopPathsOf(): Record<Locale, string> {
  return Object.fromEntries(locales.map((l) => [l, shopPath(l)])) as Record<Locale, string>;
}

/** Static params of the shop page: none while every product page is off. */
export function shopSlugParams(f: ShopFlags): { locale: Locale; slug: string }[] {
  return isShopEnabled(f) ? locales.map((locale) => ({ locale, slug: salesSlugs.shop[locale] })) : [];
}

/** Link target for the header, footer and strips: null while the shop is off. */
export function shopHref(locale: Locale, f: ShopFlags): string | null {
  return isShopEnabled(f) ? shopPath(locale) : null;
}

export const shopUpdated = "2026-12-07";
