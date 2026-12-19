import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, pathFor, type Locale } from "@/i18n/config";
import { getDictionary } from "@/content";
import { giftCopy } from "@/content/gift";
import { sales } from "@/content/promise-kit/sales.ts";
import { shopCopy } from "@/content/shop";
import { storefront } from "@/content/shop/storefront.ts";
import { buildMetadataFor, pathAlternates } from "@/lib/seo";
import { breadcrumbsLd, graph } from "@/lib/jsonld";
import { absoluteUrl } from "@/lib/site";
import { formatGiftPrice, giftPath, promiseKitHref } from "@/lib/gift";
import { formatKitPrice } from "@/lib/promiseKit";
import { isShopEnabled, shopFlags, shopPath, shopPathsOf, type ShopFlags } from "@/lib/shopPage";
import { JsonLd } from "../JsonLd";
import { BuyButton } from "../gift/BuyButton";
import { OneVoucher } from "../gift/Voucher";
import { PlushWaitlist } from "./PlushWaitlist";

/** Sample code on the voucher preview: the real format, obviously not a real code. */
const SAMPLE_CODE = "PP-XXXX-XXXX-XXXX";

function Tick() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-mint-text)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-0.5 shrink-0">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

/** The printable voucher with a sample code, tilted like a card on a table. Decorative: the caption / alt carries the meaning. */
export function VoucherMockup({ locale, className = "" }: { locale: Locale; className?: string }) {
  return (
    <div className={`pointer-events-none select-none ${className}`} aria-hidden="true">
      <div className="-rotate-2 rounded-[3.2%] shadow-[0_18px_40px_rgba(18,22,20,0.22)]">
        <OneVoucher locale={locale} code={SAMPLE_CODE} />
      </div>
    </div>
  );
}

/** Cover of the Promise Kit with one more page peeking out behind it. */
function KitMockup({ locale, className = "" }: { locale: Locale; className?: string }) {
  return (
    <div className={`relative aspect-[900/1273] ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/promise-kit/preview-${locale}-promise.webp`} alt="" width={900} height={1273} loading="lazy" className="absolute inset-0 h-full w-full translate-x-[14%] rotate-6 rounded-[6px] shadow-[0_10px_24px_rgba(18,22,20,0.16)]" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/promise-kit/preview-${locale}-cover.webp`} alt={sales[locale].previewAlt.cover} width={900} height={1273} loading="lazy" className="relative h-full w-full -rotate-2 rounded-[6px] shadow-[0_14px_30px_rgba(18,22,20,0.22)]" />
    </div>
  );
}

type Product = {
  key: "gift" | "kit";
  name: string;
  line: string;
  points: string[];
  price: string;
  href: string;
  buyLabel: string;
};

function productsOf(locale: Locale, flags: ShopFlags): Product[] {
  const s = storefront[locale];
  const list: Product[] = [];
  if (flags.gift) {
    list.push({ key: "gift", name: giftCopy[locale].breadcrumb, line: s.gift.line, points: s.gift.points, price: formatGiftPrice(locale), href: giftPath(locale, "gift"), buyLabel: giftCopy[locale].buy.button });
  }
  if (flags.kit) {
    list.push({ key: "kit", name: sales[locale].breadcrumb, line: s.kit.line, points: s.kit.points, price: formatKitPrice(locale), href: promiseKitHref(locale), buyLabel: sales[locale].buy });
  }
  return list;
}

function ProductVisual({ product, locale, compact = false }: { product: Product; locale: Locale; compact?: boolean }) {
  return product.key === "gift" ? (
    <VoucherMockup locale={locale} className={compact ? "w-full max-w-[170px] sm:max-w-[220px]" : "w-[78%] max-w-[300px]"} />
  ) : (
    <KitMockup locale={locale} className={compact ? "h-[110px] sm:h-[130px]" : "h-[170px] sm:h-[180px]"} />
  );
}

function ProductCard({ product, locale, headingLevel }: { product: Product; locale: Locale; headingLevel: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  const more = storefront[locale].more;
  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-[26px] border border-line bg-white" aria-labelledby={`product-${product.key}`}>
      <Link href={product.href} tabIndex={-1} aria-hidden="true" className="flex h-[220px] items-center justify-center bg-mint px-6 sm:h-[220px]">
        <ProductVisual product={product} locale={locale} />
      </Link>
      <div className="flex flex-1 flex-col gap-4 p-6 sm:p-8">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <H id={`product-${product.key}`} className="h-card text-[26px]">
            <Link href={product.href} className="hover:underline">{product.name}</Link>
          </H>
          <p className="font-display text-[30px] font-extrabold leading-none tracking-[-0.02em]">{product.price}</p>
        </div>
        <p className="text-[17px] leading-relaxed text-muted">{product.line}</p>
        <ul className="flex flex-col gap-2 text-[15px]">
          {product.points.map((p) => (
            <li key={p} className="flex gap-2.5"><Tick /><span>{p}</span></li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-start gap-x-5 gap-y-2 pt-2">
          <BuyButton product={product.key === "gift" ? "gift_voucher" : "promise_kit"} locale={locale} label={`${product.buyLabel} · ${product.price}`} placement="shop" />
          <Link href={product.href} className="rich-link mt-3 text-[15px] font-semibold">{more}</Link>
        </div>
      </div>
    </article>
  );
}

export function shopMetadata(locale: string): Metadata {
  if (!isShopEnabled(shopFlags()) || !isLocale(locale)) return {};
  const s = storefront[locale];
  return buildMetadataFor({ locale, path: shopPath(locale), languages: pathAlternates(shopPathsOf()), title: s.meta.title, description: s.meta.description });
}

export function ShopPage({ locale: localeParam }: { locale: string }) {
  const flags = shopFlags();
  if (!isShopEnabled(flags) || !isLocale(localeParam)) notFound();
  const locale: Locale = localeParam;
  const s = storefront[locale];
  const dict = getDictionary(locale);
  const home = pathFor(locale, "home");
  const products = productsOf(locale, flags);
  const ld = graph(
    { "@type": "CollectionPage", "@id": `${absoluteUrl(shopPath(locale))}#webpage`, url: absoluteUrl(shopPath(locale)), name: s.meta.title, description: s.meta.description, inLanguage: locale },
    breadcrumbsLd([{ name: dict.common.breadcrumbHome, path: home }, { name: s.nav, path: shopPath(locale) }]),
  );
  return (
    <>
      <JsonLd data={ld} />
      <div className="container-page pb-24 pt-8 sm:pt-10">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
          <ol className="flex items-center gap-2">
            <li><Link href={home} className="hover:text-graphite">{dict.common.breadcrumbHome}</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-medium text-graphite">{s.nav}</li>
          </ol>
        </nav>
        <header className="mb-8 flex max-w-3xl flex-col gap-3">
          <p className="eyebrow">{s.eyebrow}</p>
          <h1 className="h-display text-[clamp(32px,4vw,52px)]">{s.title}</h1>
          <p className="text-[18px] leading-relaxed text-muted">{s.lead}</p>
        </header>
        <div className={`grid gap-6 ${products.length > 1 ? "lg:grid-cols-2" : "max-w-2xl"}`}>
          {products.map((p) => (
            <ProductCard key={p.key} product={p} locale={locale} headingLevel={2} />
          ))}
        </div>
        <p className="mt-6 text-sm text-muted">{shopCopy[locale].checkout.secure}</p>
        {/* Plush Curio: not made yet — no price, no buy button, only "tell me when" (David 2026-12-07, interest test). */}
        <article aria-labelledby="product-plush" className="mt-10 grid overflow-hidden rounded-[26px] border border-dashed border-graphite/30 bg-white md:grid-cols-[280px_1fr]">
          <div className="flex h-[260px] items-center justify-center overflow-hidden bg-[#f2f2f0] md:h-auto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/curio/curio-plush.webp" alt={s.plush.imageAlt} width={720} height={964} loading="lazy" className="h-full w-full object-contain md:object-cover" />
          </div>
          <div className="flex flex-col gap-3 p-6 sm:p-8">
            <p><span className="inline-flex rounded-full bg-graphite px-3 py-1 text-[13px] font-bold text-white">{s.plush.badge}</span></p>
            <h2 id="product-plush" className="h-card text-[26px]">{s.plush.name}</h2>
            <p className="max-w-xl text-[17px] leading-relaxed text-muted">{s.plush.line}</p>
            <div className="max-w-xl pt-1"><PlushWaitlist locale={locale} /></div>
          </div>
        </article>
        <p className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-[22px] bg-mint-tint px-6 py-5 text-[17px]">
          <span>{s.app.text}</span>
          <Link href={pathFor(locale, "pricing")} className="rich-link font-semibold">{s.app.link}</Link>
        </p>
      </div>
    </>
  );
}

/**
 * Compact product row: shows what we sell and links to the shop. Renders nothing while the shop is off.
 * Home and pricing pages use the default »buy today« heading. Care / food, breed and colouring pages (M6-S14,
 * 2026-12-19 — 96 % of search clicks land there and none saw a product) pass `family`: a heading that says who the
 * products are for, and `kitFirst` puts the 6,90 € printable kit first where visitors are already printing.
 * `placement` goes with the begin_checkout analytics event so sales can be traced to the page type.
 */
export function ShopStrip({
  locale,
  headingLevel = 2,
  placement = "home",
  family = false,
  kitFirst = false,
}: {
  locale: Locale;
  headingLevel?: 2 | 3;
  placement?: string;
  family?: boolean;
  kitFirst?: boolean;
}) {
  const flags = shopFlags();
  if (!isShopEnabled(flags)) return null;
  const s = storefront[locale];
  const all = productsOf(locale, flags);
  const products = kitFirst ? [...all].sort((a, b) => (a.key === "kit" ? -1 : 0) - (b.key === "kit" ? -1 : 0)) : all;
  const H = headingLevel === 2 ? "h2" : "h3";
  const Hp = headingLevel === 2 ? "h3" : "h4";
  return (
    <section aria-labelledby="shop-strip-title" className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <p className="eyebrow">{s.strip.eyebrow}</p>
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <H id="shop-strip-title" className="h-card text-[28px] sm:text-[32px]">{family ? s.strip.familyTitle : s.strip.title}</H>
          <Link href={shopPath(locale)} className="rich-link text-[16px] font-semibold">{s.strip.all} →</Link>
        </div>
      </div>
      <ul className="grid gap-5 md:grid-cols-2">
        {products.map((p) => (
          <li key={p.key} className="flex min-w-0 flex-col overflow-hidden rounded-[22px] border border-line bg-white sm:grid sm:grid-cols-[180px_1fr]">
            <Link href={p.href} tabIndex={-1} aria-hidden="true" className="flex h-[130px] items-center justify-center bg-mint p-3 sm:h-auto sm:p-4">
              <ProductVisual product={p} locale={locale} compact />
            </Link>
            <div className="flex min-w-0 flex-col gap-2 p-5">
              <Hp className="h-card text-[20px]"><Link href={p.href} className="hover:underline">{p.name}</Link></Hp>
              <p className="text-[15px] leading-relaxed text-muted">{p.line}</p>
              <div className="mt-auto flex flex-wrap items-start gap-x-4 gap-y-1 pt-2">
                <BuyButton product={p.key === "gift" ? "gift_voucher" : "promise_kit"} locale={locale} label={`${p.buyLabel} · ${p.price}`} placement={placement} />
                <Link href={p.href} className="rich-link mt-3 text-[15px] font-semibold">{s.more}</Link>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
