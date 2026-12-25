import Link from "next/link";
import { englishOnlyPages, pathFor, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/content/types";
import { liveStores, site } from "@/lib/site";
import { storeTrademarks } from "@/lib/storeBadges";
import { companyAddress, companyIdLabels, companyTaxId } from "@/content";
import { registry } from "@/content/registry/registry";
import { speciesHref } from "@/lib/registry/views";
import { StoreButtons } from "./Cta";
import { ProductHuntBadge } from "./ProductHuntBadge";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { promiseKitConfig, promiseKitFooterHref } from "@/lib/promiseKit";
import { sales } from "@/content/promise-kit/sales.ts";
import { giftPath, isGiftEnabled } from "@/lib/gift";
import { giftCopy } from "@/content/gift";
import { shopFlags, shopHref } from "@/lib/shopPage";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const year = new Date().getFullYear();
  const ids = companyIdLabels[locale];
  const [taxLabel, taxValue] = companyTaxId(locale);
  return (
    <footer className="on-dark bg-graphite text-muted-dark">
      <div className="container-page flex flex-col gap-10 pb-10 pt-14">
        {/* The app's store badges on every page (David 2026-12-24). */}
        {liveStores ? (
          <div className="flex flex-col gap-5 border-b border-graphite-3 pb-10 md:flex-row md:items-center md:justify-between">
            <p className="font-display text-[28px] font-extrabold leading-tight tracking-[-0.02em] text-fog">{dict.cta.primary}</p>
            <div className="flex flex-wrap items-center gap-3">
              <StoreButtons locale={locale} dict={dict} section="site_footer" />
              <ProductHuntBadge locale={locale} section="site_footer" />
            </div>
          </div>
        ) : null}
        {/* Even grid: brand column + five link columns (David 2026-10-25: no empty middle; 2026-12-07: balanced columns).
            Below xl the brand block sits on its own row so long German / Finnish labels never run off the edge. */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-8 xl:grid-cols-[minmax(0,1.4fr)_repeat(5,minmax(0,1fr))] xl:gap-x-10">
          <div className="col-span-2 flex max-w-sm flex-col gap-5 sm:col-span-3 lg:col-span-5 xl:col-span-1">
            <Link href={pathFor(locale, "home")} aria-label={`PetPrep — ${dict.nav.home}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/petprep-logo-horizontal-inverse.svg" alt="PetPrep" width={128} height={32} className="h-8 w-auto" />
            </Link>
            <p className="text-[15px] leading-relaxed">{dict.footer.tagline}</p>
            {/* Accessibility badge (David 2026-10-23/25): only facts that are in the app, no "certified". */}
            <Link
              href={pathFor(locale, "accessibility")}
              className="flex w-fit items-center gap-3 rounded-full border border-graphite-3 bg-white/5 py-2.5 pl-2.5 pr-4 hover:border-mint"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-mint">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#121614" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="4.5" r="1.8" />
                  <path d="M5 8.5l7 1.5 7-1.5M12 10v5M9 21l3-6 3 6" />
                </svg>
              </span>
              <span className="flex flex-col">
                <span className="text-[15px] font-semibold text-fog">{dict.footer.a11yBadge.title}</span>
                <span className="text-[13px] leading-snug">{dict.footer.a11yBadge.text}</span>
              </span>
            </Link>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <LanguageSwitcher label={dict.lang.label} dark align="left" />
              <span className="flex items-center gap-4">
                <a href={site.social.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok" title="TikTok" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-graphite-3 hover:border-mint hover:text-mint">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12.53.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                  </svg>
                </a>
                <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-graphite-3 hover:border-mint hover:text-mint">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </a>
                <a href={site.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" title="YouTube" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-graphite-3 hover:border-mint hover:text-mint">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" d="M2.5 7.2c.2-1.5 1.3-2.6 2.8-2.8C7.4 4.1 9.7 4 12 4s4.6.1 6.7.4c1.5.2 2.6 1.3 2.8 2.8.3 1.6.5 3.2.5 4.8s-.2 3.2-.5 4.8c-.2 1.5-1.3 2.6-2.8 2.8-2.1.3-4.4.4-6.7.4s-4.6-.1-6.7-.4c-1.5-.2-2.6-1.3-2.8-2.8C2.2 15.2 2 13.6 2 12s.2-3.2.5-4.8zM10 8.5v7l6-3.5-6-3.5z" />
                  </svg>
                </a>
                <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-graphite-3 hover:border-mint hover:text-mint">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11.25H3V9.75zm6.5 0h3.83v1.54h.05c.53-1.01 1.84-2.07 3.79-2.07 4.05 0 4.8 2.66 4.8 6.13V21h-4v-4.98c0-1.19-.02-2.72-1.66-2.72-1.66 0-1.91 1.3-1.91 2.63V21h-4V9.75z" />
                  </svg>
                </a>
              </span>
            </div>
          </div>
          <div className="contents text-sm">
            {dict.footer.groups.map((g) => {
              const shop = g.shop ? shopHref(locale, shopFlags()) : null;
              const titleHref = g.titlePage ? pathFor(locale, g.titlePage) : shop;
              return (
                <nav key={g.title} aria-label={g.title} className="flex flex-col gap-2.5">
                  <h2 className="font-semibold text-fog">
                    {titleHref ? <Link href={titleHref} className="underline-offset-2 hover:underline">{g.title}</Link> : g.title}
                  </h2>
                  {[
                    // Shop column (M6-S11, David 2026-12-07): the products first, each only while its switch is on.
                    ...(g.shop && isGiftEnabled()
                      ? [<Link key="gift" href={giftPath(locale, "gift")} className="hover:text-fog">{giftCopy[locale].breadcrumb}</Link>]
                      : []),
                    ...(g.shop && promiseKitFooterHref(promiseKitConfig().enabled, locale)
                      ? [<Link key="promiseKit" href={promiseKitFooterHref(promiseKitConfig().enabled, locale)!} className="hover:text-fog">{sales[locale].breadcrumb}</Link>]
                      : []),
                    ...g.links.flatMap((k) => [
                      <Link key={k} href={englishOnlyPages.includes(k) ? pathFor("en", k) : pathFor(locale, k)} hrefLang={englishOnlyPages.includes(k) ? "en" : undefined} className="hover:text-fog">
                        {dict.pages[k].navLabel ?? dict.pages[k].eyebrow}
                        {englishOnlyPages.includes(k) && locale !== "en" ? <span className="ml-1 text-xs font-semibold opacity-70">(EN)</span> : null}
                      </Link>,
                      // Species catalogues of the animal register, indented under "Animals".
                      ...(k === "animals"
                        ? registry.species.map((sp) => (
                            <Link key={sp.id} href={speciesHref(locale, sp)} className="pl-3 hover:text-fog">
                              {sp.name[locale].many}
                            </Link>
                          ))
                        : []),
                    ]),
                  ]}
                </nav>
              );
            })}
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-4 border-t border-graphite-3 pt-6 text-[13px]">
          <span>
            © {year} {site.name}. {dict.footer.rights} {dict.footer.dataEu}
          </span>
          {/* Kockica opens its cookie settings from any element with data-kockica-preferences. */}
          <a href="#" data-kockica-preferences className="underline-offset-2 hover:text-fog hover:underline">
            {dict.footer.cookieSettings}
          </a>
          {/* Operator identity (ZEPT / GDPR): legal name, registered address and identifiers. */}
          <p className="w-full text-[12px] leading-relaxed">
            {dict.footer.company} {site.company.legalName}, {companyAddress(locale)} · {taxLabel} {taxValue} · {ids.registration} {site.company.registrationNumber}
          </p>
          {liveStores ? <p className="w-full text-[12px] leading-relaxed">{storeTrademarks[locale]}</p> : null}
        </div>
      </div>
    </footer>
  );
}
