import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, localeMeta, locales, pageKeyFromSlug, salesPageFromSlug, sitePageKeys, pageSlugs, pathFor, type Locale } from "@/i18n/config";
import { getDictionary } from "@/content";
import type { Block } from "@/content/types";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbLd, faqLd, graph, webPageLd } from "@/lib/jsonld";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { AppPromptHint } from "@/components/AppPromptHint";
import { Blocks } from "@/components/Blocks";
import { StoreButtons } from "@/components/Cta";
import { coloringHubLd } from "@/components/coloring/ColoringPages";
import { assertGift, giftMetadata, GiftPage, RedeemPage } from "@/components/gift/GiftPages";
import { PromiseKitPage, promiseKitMetadata } from "@/components/promise-kit/PromiseKitPage";
import { giftSlugParams } from "@/lib/giftRoutes";
import { promiseKitConfig, promiseKitSlugParams } from "@/lib/promiseKit";
import { ShopPage, shopMetadata } from "@/components/shop/Storefront";
import { shopFlags, shopSlugParams } from "@/lib/shopPage";
import { isQuizHubSlug } from "@/content/quiz/slugs";
import { QuizHubPage, quizHubMetadata, quizHubParams } from "@/components/quiz/QuizPages";

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...locales.flatMap((locale) => sitePageKeys.map((key) => ({ locale, slug: pageSlugs[key][locale] }))),
    // Gift voucher (M6-S01) and Pet Promise Kit (M6-S02) sales pages, in every language, each only while its switch is on.
    ...giftSlugParams(),
    ...promiseKitSlugParams(promiseKitConfig().enabled),
    // Shop page listing every product (M6-S11), while at least one product page is on.
    ...shopSlugParams(shopFlags()),
    // "Before you get a dog" hub (M6-S06), every language.
    ...quizHubParams(),
  ];
}

function resolve(localeParam: string, slug: string) {
  if (!isLocale(localeParam)) return undefined;
  const key = pageKeyFromSlug(localeParam, slug);
  if (!key) return undefined;
  return { locale: localeParam as Locale, key };
}

const legalKeys = new Set(["privacy", "terms"]);
/** Pages where the app sign-up bar and pop-up stay away: legal and account pages, contact, partners (a different audience). */
const noPromptKeys = new Set(["privacy", "terms", "childSafety", "deleteAccount", "accessibility", "contact", "partners"]);

export async function generateMetadata({ params }: PageProps<"/[locale]/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  if (isLocale(locale) && isQuizHubSlug(locale, slug)) return quizHubMetadata(locale);
  const sales = isLocale(locale) ? salesPageFromSlug(locale, slug) : undefined;
  if (sales) return sales === "promiseKit" ? promiseKitMetadata(locale) : sales === "shop" ? shopMetadata(locale) : giftMetadata(sales, locale);
  const r = resolve(locale, slug);
  if (!r) return {};
  const page = getDictionary(r.locale).pages[r.key];
  return buildMetadata({ locale: r.locale, key: r.key, title: page.meta.title, description: page.meta.description });
}

function formatDate(locale: Locale, iso: string) {
  return new Intl.DateTimeFormat(localeMeta[locale].intl, { dateStyle: "long" }).format(new Date(iso));
}

export default async function SubPage({ params }: PageProps<"/[locale]/[slug]">) {
  const { locale: localeParam, slug } = await params;
  if (isLocale(localeParam) && isQuizHubSlug(localeParam, slug)) return <QuizHubPage locale={localeParam} />;
  const sales = isLocale(localeParam) ? salesPageFromSlug(localeParam, slug) : undefined;
  if (sales === "promiseKit") return <><AppPromptHint variant="none" /><PromiseKitPage locale={localeParam} /></>;
  if (sales === "shop") return <><AppPromptHint variant="none" /><ShopPage locale={localeParam} /></>;
  if (sales) {
    const lang = assertGift(localeParam);
    return <><AppPromptHint variant="none" />{sales === "gift" ? <GiftPage lang={lang} /> : <RedeemPage lang={lang} />}</>;
  }
  const r = resolve(localeParam, slug);
  if (!r) notFound();
  const { locale, key } = r;
  const dict = getDictionary(locale);
  const page = dict.pages[key];
  const isLegal = legalKeys.has(key);

  const faqBlocks = page.blocks.filter((b): b is Extract<Block, { type: "faq" }> => b.type === "faq");
  const faqItems = faqBlocks.flatMap((b) => b.items);
  const ld = graph(
    webPageLd(locale, key, page.meta.title, page.meta.description),
    breadcrumbLd(locale, dict, key, page.navLabel ?? page.eyebrow),
    ...(faqItems.length ? [faqLd(faqItems)] : []),
    ...(key === "coloring" ? [coloringHubLd(locale, page.meta.title, page.meta.description)] : []),
  );

  return (
    <>
      <JsonLd data={ld} />
      {noPromptKeys.has(key) ? <AppPromptHint variant="none" /> : key === "care" ? <AppPromptHint variant="care" /> : null}
      <div className="container-page pb-24 pt-10 sm:pt-14">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted">
          <ol className="flex items-center gap-2">
            <li><Link href={pathFor(locale, "home")} className="hover:text-graphite">{dict.common.breadcrumbHome}</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-medium text-graphite">{page.navLabel ?? page.eyebrow}</li>
          </ol>
        </nav>

        <div className={page.hero ? "mb-14 grid items-center gap-8 sm:mb-16 lg:grid-cols-[1fr_minmax(0,420px)] lg:gap-12" : ""}>
        <header className={`flex max-w-4xl flex-col gap-5 ${page.hero ? "" : "mb-14 sm:mb-16"}`}>
          <p className="eyebrow flex flex-wrap items-center gap-3">
            {page.eyebrow}
            {page.planned ? (
              <span className="rounded-full bg-graphite px-2.5 py-1 text-[11px] tracking-[0.08em] text-mint">{dict.common.planned}</span>
            ) : null}
          </p>
          <h1 className={`h-display ${isLegal ? "text-[clamp(36px,5vw,56px)]" : "text-[clamp(38px,5.4vw,68px)]"}`}>{page.title}</h1>
          <p className="max-w-3xl text-[19px] leading-relaxed text-muted">{page.lead}</p>
          {isLegal ? (
            <p className="text-sm text-muted">
              {dict.common.lastUpdated}: <time dateTime={site.legalUpdated}>{formatDate(locale, site.legalUpdated)}</time>
            </p>
          ) : null}
          {isLegal && !site.legalReviewed ? (
            <p className="max-w-3xl rounded-[14px] bg-warn-tint px-4 py-3 text-sm leading-relaxed">{dict.common.legalDraft}</p>
          ) : null}
          {page.planned ? <p className="max-w-3xl rounded-[14px] bg-mint-tint px-4 py-3 text-sm leading-relaxed">{dict.common.plannedNote}</p> : null}
        </header>
        {page.hero ? (
          <div className="mx-auto w-full max-w-[420px] rounded-[30px] bg-mint p-6 sm:p-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={page.hero.src} alt={page.hero.alt} width={page.hero.width} height={page.hero.height} fetchPriority="high" className="h-auto w-full" />
          </div>
        ) : null}
        </div>

        <Blocks blocks={page.blocks} locale={locale} dict={dict} />

        {!isLegal && key !== "contact" ? (
          <div className="mt-20 flex flex-wrap items-start justify-between gap-6 rounded-[30px] bg-mint px-6 py-10 sm:px-10">
            <div className="flex max-w-md flex-col gap-2">
              <p className="font-display text-[28px] font-extrabold leading-tight tracking-[-0.02em] sm:text-[34px]">{dict.home.final.title}</p>
              <p className="leading-relaxed">{dict.earlyAccess.text}</p>
            </div>
            <div className="w-full max-w-[560px]"><StoreButtons locale={locale} dict={dict} section="page_cta" /></div>
          </div>
        ) : null}
      </div>
    </>
  );
}
