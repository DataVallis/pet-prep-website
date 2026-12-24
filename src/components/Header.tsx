import Link from "next/link";
import { pathFor, type Locale, type PageKey } from "@/i18n/config";
import type { Dictionary } from "@/content/types";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { PrimaryCta } from "./Cta";
import { StoreLinks } from "./StoreLinks";
import { liveStores } from "@/lib/site";
import { MobileMenu } from "./MobileMenu";
import { NavLink, DESKTOP_ITEM, DESKTOP_ACTIVE } from "./NavLink";
import { KidsMobile } from "./kids/Kids";
import { KidsMenu } from "./kids/KidsMenu";
import { quizCopy } from "@/content/quiz";
import { quizHubPath } from "@/content/quiz/slugs";
import { storefront } from "@/content/shop/storefront.ts";
import { shopFlags, shopHref } from "@/lib/shopPage";
import { giftPath, promiseKitHref } from "@/lib/gift";

/** Shopping bag next to the shop label (M6-S11): the one nav item that sells, so it reads at a glance. */
function BagIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
      <path d="M5 8h14l-1.2 11.1a2 2 0 0 1-2 1.9H8.2a2 2 0 0 1-2-1.9L5 8z" />
      <path d="M9 10V7a3 3 0 0 1 6 0v3" />
    </svg>
  );
}

// "When it comes home" moved to the footer to make room for "For kids" (David 2026-10-31).
/** Active item in the mobile menu: mint bar on the left + mint-text colour. */
const MOBILE_ACTIVE = "border-l-4 !border-l-mint pl-3 text-mint-text";

const navKeys: PageKey[] = ["howItWorks", "parents", "animals", "care"];

export function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const label = (k: PageKey) => dict.pages[k].navLabel ?? dict.pages[k].eyebrow;
  const shop = shopHref(locale, shopFlags());
  // The product pages belong to the shop: the item stays marked there too.
  const shopPages = [giftPath(locale, "gift"), giftPath(locale, "redeem"), promiseKitHref(locale)];
  return (
    <>
    <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-white focus:px-3 focus:py-2">
      {dict.nav.skip}
    </a>
    {/* Desktop top bar (David 2026-12-07): language + shop live here so the main menu is not crowded.
        It scrolls away; only the main bar below stays sticky. z-40 keeps the language list above it. */}
    <div className="relative z-40 hidden border-b border-line bg-white xl:block">
      <div className="container-page flex h-9 items-center justify-end gap-2 text-[13px] font-medium">
        {shop ? (
          <NavLink href={shop} alsoActiveFor={shopPages} className="inline-flex min-h-8 items-center gap-1.5 rounded-xl px-2 text-graphite hover:text-mint-text" activeClassName="!text-mint-text">
            <span className="inline-flex items-center gap-1.5">
              <BagIcon />
              {storefront[locale].nav}
            </span>
          </NavLink>
        ) : null}
        <LanguageSwitcher label={dict.lang.label} compact />
      </div>
    </div>
    <header className="sticky top-0 z-30 border-b border-line bg-fog/90 backdrop-blur-md">
      <div className="container-page flex h-16 items-center gap-2 sm:gap-3 xl:gap-6">
        <Link href={pathFor(locale, "home")} className="flex shrink-0 items-center" aria-label={`PetPrep — ${dict.nav.home}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/petprep-logo-horizontal.svg" alt="PetPrep" width={128} height={32} className="h-8 w-auto" />
        </Link>

        <nav aria-label="Main" className="hidden flex-1 items-center gap-4 whitespace-nowrap text-[15px] font-medium xl:flex 2xl:gap-7">
          {navKeys.map((k) => (
            <NavLink key={k} href={pathFor(locale, k)} className={DESKTOP_ITEM} activeClassName={DESKTOP_ACTIVE}>
              {label(k)}
            </NavLink>
          ))}
          <KidsMenu locale={locale} />
          <NavLink href={quizHubPath(locale)} className={DESKTOP_ITEM} activeClassName={DESKTOP_ACTIVE}>
            {quizCopy[locale].nav}
          </NavLink>
          <NavLink href={pathFor(locale, "pricing")} className={DESKTOP_ITEM} activeClassName={DESKTOP_ACTIVE}>
            {label("pricing")}
          </NavLink>
        </nav>

        <div className="ml-auto hidden shrink-0 items-center gap-3 xl:flex">
          {liveStores ? (
            <StoreLinks stores={liveStores} locale={locale} labels={{ ios: dict.cta.ios, android: dict.cta.android }} section="header" size="header" />
          ) : (
            <PrimaryCta locale={locale} dict={dict} className="!min-h-10 !px-4 !text-[15px]" />
          )}
        </div>

        {/* Phones and tablets: the badge of the visitor's own store, always in sight (David 2026-12-24). */}
        {liveStores ? (
          <div className="ml-auto max-[359px]:hidden xl:hidden [&:not(:empty)+details]:ml-0">
            <StoreLinks stores={liveStores} locale={locale} labels={{ ios: dict.cta.ios, android: dict.cta.android }} section="header" size="header" ownOnly />
          </div>
        ) : null}

        {/* Mobile menu: opens without JavaScript; with JS it closes on navigation */}
        <MobileMenu
          summary={
          <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-xl border border-line bg-white [&::-webkit-details-marker]:hidden" aria-label={dict.nav.menu}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className="group-open:hidden">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className="hidden group-open:block">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </summary>
          }
        >
            <nav aria-label="Mobile" className="flex flex-col">
              {(["howItWorks", "parents", "animals", "care"] as PageKey[]).map((k) => (
                <NavLink key={k} href={pathFor(locale, k)} className="border-b border-line py-3 text-[17px] font-semibold" activeClassName={MOBILE_ACTIVE}>
                  {label(k)}
                </NavLink>
              ))}
              <NavLink href={quizHubPath(locale)} className="border-b border-line py-3 text-[17px] font-semibold" activeClassName={MOBILE_ACTIVE}>
                {quizCopy[locale].nav}
              </NavLink>
              <KidsMobile locale={locale} />
              {(["afterAdoption", "pricing"] as PageKey[]).map((k) => (
                <NavLink key={k} href={pathFor(locale, k)} className="border-b border-line py-3 text-[17px] font-semibold" activeClassName={MOBILE_ACTIVE}>
                  {label(k)}
                </NavLink>
              ))}
              {/* Shop sits with the other practical items, not on top (David 2026-12-07: »nočem da je shop najbolj izpostavljen«). */}
              {shop ? (
                <NavLink href={shop} alsoActiveFor={shopPages} className="flex items-center gap-2 border-b border-line py-3 text-[17px] font-semibold" activeClassName={MOBILE_ACTIVE}>
                  {storefront[locale].nav}
                  <BagIcon />
                </NavLink>
              ) : null}
              {(["faq", "contact"] as PageKey[]).map((k) => (
                <NavLink key={k} href={pathFor(locale, k)} className="border-b border-line py-3 text-[17px] font-semibold last:border-0" activeClassName={MOBILE_ACTIVE}>
                  {label(k)}
                </NavLink>
              ))}
            </nav>
            <div className="mt-4 flex flex-col gap-4">
              <LanguageSwitcher label={dict.lang.label} align="inline" />
              <PrimaryCta locale={locale} dict={dict} />
            </div>
        </MobileMenu>
      </div>
    </header>
    </>
  );
}
