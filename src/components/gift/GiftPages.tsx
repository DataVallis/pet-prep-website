import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getDictionary } from "@/content";
import { giftCopy } from "@/content/gift";
import { shopCopy } from "@/content/shop";
import { storefront } from "@/content/shop/storefront.ts";
import { isLocale, pathFor } from "@/i18n/config";
import { buildMetadataFor, pathAlternates } from "@/lib/seo";
import { breadcrumbsLd, faqLd, graph } from "@/lib/jsonld";
import { absoluteUrl } from "@/lib/site";
import { formatGiftPrice, giftPath, giftPathsOf, isGiftEnabled, isPromiseKitEnabled, promiseKitHref, type GiftLocale, type GiftPageKey } from "@/lib/gift";
import { Faq } from "../Faq";
import { JsonLd } from "../JsonLd";
import { BuyButton } from "./BuyButton";
import { RedeemFlow } from "./RedeemFlow";
import { ThanksClient } from "./ThanksClient";
import { VoucherMockup } from "../shop/Storefront";
import { shopPath } from "@/lib/shopPage";

/** The `[slug]` routes call this: the language of a gift page, or a 404 while the switch is off. */
export function assertGift(locale: string): GiftLocale {
  if (!isGiftEnabled() || !isLocale(locale)) notFound();
  return locale;
}

export function giftMetadata(page: GiftPageKey, locale: string): Metadata {
  if (!isGiftEnabled() || !isLocale(locale)) return {};
  const lang: GiftLocale = locale;
  const copy = giftCopy[lang];
  const meta = page === "gift" ? copy.meta : page === "thanks" ? copy.thanks.meta : copy.redeem.meta;
  // Thanks and redeem are never indexed.
  const noIndex = page !== "gift";
  const paths = giftPathsOf(page);
  const base = buildMetadataFor({
    locale: lang,
    path: paths[lang],
    languages: pathAlternates(paths),
    title: meta.title,
    description: meta.description,
    noIndex,
  });
  // noindex pages keep their language alternates: the language switcher reads them from <head>.
  return noIndex
    ? {
        ...base,
        alternates: { canonical: absoluteUrl(paths[lang]), languages: pathAlternates(paths) },
        robots: { index: false, follow: false },
        // The thank-you address carries the Stripe session id: never send it on as a referrer (M6-S09).
        ...(page === "thanks" ? { referrer: "no-referrer" as const } : {}),
      }
    : base;
}

/** `inShop`: the sales page sits under the shop since 2026-12-07 — Home / Shop / Gift voucher. */
function Breadcrumb({ lang, label, inShop = false }: { lang: GiftLocale; label: string; inShop?: boolean }) {
  const dict = getDictionary(lang);
  return (
    <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted">
      <ol className="flex items-center gap-2">
        <li><Link href={pathFor(lang, "home")} className="hover:text-graphite">{dict.common.breadcrumbHome}</Link></li>
        <li aria-hidden="true">/</li>
        {inShop ? (
          <>
            <li><Link href={shopPath(lang)} className="hover:text-graphite">{storefront[lang].nav}</Link></li>
            <li aria-hidden="true">/</li>
          </>
        ) : null}
        <li aria-current="page" className="font-medium text-graphite">{label}</li>
      </ol>
    </nav>
  );
}

function PageHead({ eyebrow, title, lead }: { eyebrow: string; title: string; lead: string }) {
  return (
    <header className="mb-12 flex max-w-4xl flex-col gap-5 sm:mb-14">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="h-display text-[clamp(36px,5vw,60px)]">{title}</h1>
      <p className="max-w-3xl text-[19px] leading-relaxed text-muted">{lead}</p>
    </header>
  );
}

export function GiftPage({ lang }: { lang: GiftLocale }) {
  const c = giftCopy[lang];
  const kitHref = isPromiseKitEnabled() ? promiseKitHref(lang) : null;
  const path = giftPath(lang, "gift");
  const dict = getDictionary(lang);
  const hero = storefront[lang].giftHero;
  const ld = graph(
    {
      "@type": "WebPage",
      "@id": `${absoluteUrl(path)}#webpage`,
      url: absoluteUrl(path),
      name: c.meta.title,
      description: c.meta.description,
      inLanguage: lang,
    },
    breadcrumbsLd([
      { name: dict.common.breadcrumbHome, path: pathFor(lang, "home") },
      { name: storefront[lang].nav, path: shopPath(lang) },
      { name: c.breadcrumb, path },
    ]),
    faqLd(c.faq.items),
  );
  return (
    <>
      <JsonLd data={ld} />
      <div className="container-page pb-24 pt-10 sm:pt-14">
        <Breadcrumb lang={lang} label={c.breadcrumb} inShop />

        {/* Hero (redesign 2026-12-07, David: »da je bon nekje viden … takoj vidno«): the voucher itself, price and buy above the fold. */}
        <div className="mb-16 grid items-center gap-x-14 gap-y-6 lg:grid-cols-[1fr_minmax(0,560px)] lg:gap-y-7">
          <header className="flex flex-col gap-4 lg:self-end">
            <p className="eyebrow">{c.eyebrow}</p>
            <h1 className="h-display text-[clamp(34px,4.6vw,60px)]">{c.title}</h1>
            <p className="max-w-xl text-[18px] leading-relaxed text-muted">{hero.lead}</p>
          </header>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <p className="font-display text-[40px] font-extrabold leading-none tracking-[-0.02em]">{formatGiftPrice(lang)}</p>
            <BuyButton product="gift_voucher" locale={lang} label={c.buy.button} />
          </div>
          <figure className="flex flex-col items-center gap-4 rounded-[30px] bg-mint px-5 py-7 sm:px-10 sm:py-12 lg:col-start-2 lg:row-span-3 lg:row-start-1">
            <VoucherMockup locale={lang} className="w-full max-w-[480px]" />
            <figcaption className="text-center text-[15px] font-medium">
              <span className="sr-only">{hero.sampleAlt}. </span>
              {hero.sample}
            </figcaption>
          </figure>
          <div className="flex flex-col gap-5 lg:self-start">
            <ul className="flex flex-col gap-2.5 text-[16px]">
              {[...hero.points, ...(kitHref ? [hero.kitPoint] : []), c.buy.validity.replace(/\.$/, "")].map((it) => (
                <li key={it} className="flex gap-2.5">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-mint-text)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-0.5 shrink-0">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                  <span>{it}</span>
                </li>
              ))}
            </ul>
            <p className="max-w-xl text-sm text-muted">
              {c.buy.priceNote} {c.buy.refund} {shopCopy[lang].checkout.secure}
            </p>
          </div>
        </div>

        <section aria-labelledby="gift-how" className="mb-20 flex flex-col gap-8">
          <h2 id="gift-how" className="h-section">{c.how.heading}</h2>
          <ol className="grid gap-5 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4">
            {c.how.steps.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[36px_1fr] gap-x-4 gap-y-1 sm:flex sm:flex-col sm:gap-3">
                <span className="row-span-2 flex h-9 w-9 items-center justify-center rounded-full bg-mint font-display text-[16px] font-extrabold">{i + 1}</span>
                <h3 className="h-card text-[20px]">{s.title}</h3>
                <p className="text-[16px] leading-relaxed text-graphite/80">{s.text}</p>
              </li>
            ))}
          </ol>
          {kitHref ? (
            <p className="text-[16px]">
              {c.kit.text} <Link href={kitHref} className="rich-link">{c.kit.button}</Link>
            </p>
          ) : null}
        </section>

        <section aria-labelledby="gift-faq" className="mb-20 flex flex-col gap-8">
          <h2 id="gift-faq" className="h-section">{c.faq.heading}</h2>
          <Faq items={c.faq.items} locale={lang} />
        </section>

        <section aria-labelledby="gift-redeem" className="flex flex-wrap items-center justify-between gap-6 rounded-[30px] bg-mint px-6 py-10 sm:px-10">
          <div className="flex max-w-xl flex-col gap-2">
            <h2 id="gift-redeem" className="font-display text-[28px] font-extrabold leading-tight tracking-[-0.02em] sm:text-[34px]">{c.redeemLink.heading}</h2>
            <p className="leading-relaxed">{c.redeemLink.text}</p>
          </div>
          {/* Plain link: a hard navigation, so no tag-manager script from an earlier page runs on the redeem page. */}
          <a href={giftPath(lang, "redeem")} className="btn btn-primary">{c.redeemLink.button}</a>
        </section>
      </div>
    </>
  );
}

export function ThanksPage({ lang }: { lang: GiftLocale }) {
  const c = giftCopy[lang];
  return (
    <div className="container-page pb-24 pt-10 sm:pt-14">
      <Breadcrumb lang={lang} label={c.breadcrumb} />
      <PageHead eyebrow={c.thanks.eyebrow} title={c.thanks.title} lead={c.thanks.lead} />
      <ThanksClient locale={lang} promiseKitHref={isPromiseKitEnabled() ? promiseKitHref(lang) : null} />
    </div>
  );
}

export function RedeemPage({ lang }: { lang: GiftLocale }) {
  const c = giftCopy[lang];
  return (
    <div className="container-page pb-24 pt-10 sm:pt-14">
      <Breadcrumb lang={lang} label={c.breadcrumb} />
      <PageHead eyebrow={c.redeem.eyebrow} title={c.redeem.title} lead={c.redeem.lead} />
      <RedeemFlow locale={lang} />
    </div>
  );
}
