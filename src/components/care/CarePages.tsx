import "server-only";
import type { Metadata } from "next";
import Link from "next/link";
import { localeMeta, locales, pageSlugs, pathFor, type Locale } from "@/i18n/config";
import { getDictionary } from "@/content";
import { registry, type Species } from "@/content/registry/registry";
import {
  careHref, careSpecies, careSpeciesBySlug, careSpeciesHref, careUpdated, foodBySlug, foodHref, foodsOf,
  levels, sourcesOf, allFoods, allVets, type Food, type Level,
} from "@/content/care/care";
import { getCareCopy, speciesWords } from "@/content/care/copy";
import { formatDay } from "@/lib/registry/views";
import { relatedFoods } from "@/lib/relatedFoods";
import { buildPathMetadata } from "@/lib/seo";
import { breadcrumbsLd, collectionLd, faqLd, graph } from "@/lib/jsonld";
import { absoluteUrl } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { StoreButtons } from "@/components/Cta";
import { ShopStrip } from "@/components/shop/Storefront";
import { quizCopy } from "@/content/quiz";
import { quizHubPath, quizPath } from "@/content/quiz/slugs";
import { VetDirectory } from "@/components/care/VetDirectory";
import { contacts, emergencyCopy, emergencySlug, emergencyUpdated, steps, type Contact } from "@/content/care/emergency";

/* ─── shared ─────────────────────────────────────────────────────────────── */

const levelStyle: Record<Level, string> = {
  toxic: "bg-danger text-white",
  dangerous: "bg-danger-tint text-danger",
  not_recommended: "bg-warn-tint text-warn",
  small_amounts: "bg-mint-tint text-mint-text",
};

export function LevelBadge({ locale, level }: { locale: Locale; level: Level }) {
  return (
    <span className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-[13px] font-semibold ${levelStyle[level]}`}>
      {getCareCopy(locale).levels[level].label}
    </span>
  );
}

const speciesOf = (id: string) => registry.species.find((s) => s.id === id)!;

/** Paths of one food in every locale that publishes it (hreflang); falls back to the species list. */
function foodPaths(f: Food): Record<Locale, string> {
  const sp = speciesOf(f.species);
  return Object.fromEntries(locales.map((l) => [l, f.locales.includes(l) ? foodHref(l, f) : careSpeciesHref(l, sp)])) as Record<Locale, string>;
}

/* ─── params (care lives under the localized "care" page slug) ─────────────── */

export function careSpeciesParams(locale: Locale) {
  return careSpecies(locale).map((s) => ({ slug: pageSlugs.care[locale], species: s.slug[locale] }));
}

export function careFoodParams(locale: Locale) {
  return careSpecies(locale).flatMap((s) =>
    foodsOf(s.id, locale).map((f) => ({ slug: pageSlugs.care[locale], species: s.slug[locale], breed: f.url_slug[locale]! })),
  );
}

/* ─── hub block (on /care) ──────────────────────────────────────────────── */

export function CareHub({ locale }: { locale: Locale }) {
  const c = getCareCopy(locale);
  const list = careSpecies(locale);
  return (
    <section className="grid gap-5 sm:grid-cols-2">
      {list.map((s) => {
        const w = speciesWords(locale, s.id);
        const foods = foodsOf(s.id, locale);
        return (
          <Link key={s.id} href={careSpeciesHref(locale, s)} className="group flex flex-col gap-3 rounded-[26px] border border-line bg-white p-6 hover:border-graphite">
            <span className="text-sm font-semibold text-muted">{c.hub.count(foods.length)}</span>
            <span className="font-display text-[26px] font-extrabold leading-tight group-hover:underline">{w.question}</span>
            <span className="leading-relaxed text-muted">{c.hub.foodsLead(w)}</span>
            <span className="mt-1 text-sm font-semibold">{c.hub.open} →</span>
          </Link>
        );
      })}
      <Link href={emergencyHref(locale)} className="group flex flex-col gap-3 rounded-[26px] bg-danger-tint p-6 sm:col-span-2">
        <span className="font-display text-[26px] font-extrabold leading-tight text-danger group-hover:underline">{emergencyCopy[locale].title}</span>
        <span className="leading-relaxed">{emergencyCopy[locale].lead}</span>
      </Link>
    </section>
  );
}

export function careHubMarkdown(locale: Locale): string {
  const c = getCareCopy(locale);
  return careSpecies(locale)
    .map((s) => {
      const w = speciesWords(locale, s.id);
      return `- **${w.question}** ${c.hub.foodsLead(w)} ${absoluteUrl(careSpeciesHref(locale, s))}`;
    })
    .join("\n");
}

/* ─── species page: /care/<species> ───────────────────────────────────────── */

export function resolveCareSpecies(locale: Locale, speciesSlug: string) {
  return careSpeciesBySlug(locale, speciesSlug);
}

export function careSpeciesMetadata(locale: Locale, sp: Species): Metadata {
  const c = getCareCopy(locale);
  const w = speciesWords(locale, sp.id);
  return buildPathMetadata({
    locale,
    paths: Object.fromEntries(locales.map((l) => [l, careSpeciesHref(l, sp)])) as Record<Locale, string>,
    title: c.species.metaTitle(w),
    description: c.species.metaDescription(w, foodsOf(sp.id, locale).length),
  });
}

export function CareSpeciesPage({ locale, species }: { locale: Locale; species: Species }) {
  const c = getCareCopy(locale);
  const dict = getDictionary(locale);
  const w = speciesWords(locale, species.id);
  const collator = new Intl.Collator(locale);
  const foods = [...foodsOf(species.id, locale)].sort((a, b) => collator.compare(a.name[locale]!, b.name[locale]!));
  const path = careSpeciesHref(locale, species);
  const ld = graph(
    collectionLd({
      locale,
      path,
      title: c.species.metaTitle(w),
      description: c.species.metaDescription(w, foods.length),
      items: foods.map((f) => ({ name: f.question[locale]!, path: foodHref(locale, f) })),
      dateModified: careUpdated(locale, species.id),
    }),
    breadcrumbsLd([
      { name: dict.common.breadcrumbHome, path: pathFor(locale, "home") },
      { name: c.breadcrumb, path: careHref(locale) },
      { name: w.question, path },
    ]),
  );
  return (
    <>
      <JsonLd data={ld} />
      <div className="container-page flex flex-col gap-12 pb-24 pt-10 sm:pt-14">
        <Crumbs locale={locale} items={[{ name: c.breadcrumb, href: careHref(locale) }, { name: species.name[locale].many }]} />
        <header className="flex max-w-4xl flex-col gap-5">
          <p className="eyebrow">{c.species.eyebrow}</p>
          <h1 className="h-display text-[clamp(38px,5.4vw,68px)]">{w.question}</h1>
          <p className="max-w-3xl text-[19px] leading-relaxed text-muted">{c.species.lead(w)}</p>
        </header>
        <Emergency locale={locale} />
        {levels.map((lv) => {
          const group = foods.filter((f) => f.level === lv);
          if (!group.length) return null;
          return (
            <section key={lv} aria-labelledby={`level-${lv}`} className="flex flex-col gap-5">
              <div className="flex flex-wrap items-center gap-3">
                <h2 id={`level-${lv}`} className="h-card text-[28px] leading-tight sm:text-[34px]">{c.levels[lv].heading}</h2>
                <span className="text-sm text-muted">({group.length})</span>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {group.map((f) => (
                  <li key={f.slug}>
                    <Link href={foodHref(locale, f)} className="group flex h-full flex-col gap-2 rounded-[20px] border border-line bg-white p-4 hover:border-graphite">
                      <span className="font-display text-[19px] font-bold group-hover:underline">{f.name[locale]}</span>
                      <span className="text-[15px] leading-relaxed text-muted">{summary(f.answer[locale]!)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
        <p className="max-w-3xl text-sm leading-relaxed text-muted">{c.food.notVetReviewed}</p>
        {species.id === "dog" ? <PlanningLinks locale={locale} /> : null}
        <ShopStrip locale={locale} placement="care_species" family />
        <AppCta locale={locale} speciesId={species.id} />
      </div>
    </>
  );
}

/* ─── food page: /care/<species>/<food> ──────────────────────────────────── */

export function resolveCareFood(locale: Locale, speciesSlug: string, foodSlug: string) {
  const species = careSpeciesBySlug(locale, speciesSlug);
  if (!species) return undefined;
  const food = foodBySlug(species.id, locale, foodSlug);
  return food ? { species, food } : undefined;
}

/**
 * Search snippet of a food page (Search Console 2026-12-17: positions 5–9 but ~0.6 % CTR, because the description was
 * the whole answer): the one-sentence verdict, then what only the page has, then who it is sourced from.
 */
export function careFoodDescription(locale: Locale, f: Food): string {
  const c = getCareCopy(locale);
  // Only short publisher names (ASPCA, VCA Animal Hospitals …): a long credit line would push the rest out of the snippet.
  // The export adds dates and authors to the name ("PDSA (no date shown)", "American Kennel Club, Anna Burke (…)"): only the
  // organisation belongs in a snippet. Journal citations ("Animals (MDPI) 16(9):1355 …") are left out.
  const publishers = [...new Set(sourcesOf(f).map((s) => s.publisher).filter((p) => !/\d\(\d+\)/.test(p)).map((p) => p.replace(/\s*[(,/].*$/, "")))].filter((p) => p.length <= 32).slice(0, 2);
  const cited = publishers.length ? ` ${c.food.sources}: ${publishers.join(", ")}.` : "";
  return `${summary(f.answer[locale]!)} ${c.food.metaMore[f.level]}${cited}`;
}

export function careFoodMetadata(locale: Locale, f: Food): Metadata {
  const c = getCareCopy(locale);
  return buildPathMetadata({
    locale,
    paths: foodPaths(f),
    title: `${f.question[locale]} ${c.food.metaTitle[f.level]}`,
    description: careFoodDescription(locale, f),
    image: { path: `/og/care/${f.species}-${f.slug}.${locale}.png`, width: 1200, height: 630, alt: f.question[locale]! },
  });
}

export function CareFoodPage({ locale, species, food: f }: { locale: Locale; species: Species; food: Food }) {
  const c = getCareCopy(locale);
  const dict = getDictionary(locale);
  const w = speciesWords(locale, species.id);
  const path = foodHref(locale, f);
  // Two pages of one publisher can share a title (e.g. a VCA article and its hospital copy): show it once.
  const sources = sourcesOf(f).filter((s, i, all) => all.findIndex((o) => o.title === s.title && o.publisher === s.publisher) === i);
  const related = relatedFoods(f, foodsOf(f.species, locale));
  const others = allFoods().filter((o) => o.slug === f.slug && o.species !== f.species && o.locales.includes(locale));
  const faq = f.faq.map((q) => ({ q: q.q[locale]!, a: q.a[locale]! }));
  const ld = graph(
    {
      "@type": "Article",
      "@id": `${absoluteUrl(path)}#article`,
      headline: f.question[locale],
      description: f.answer[locale],
      inLanguage: locale,
      url: absoluteUrl(path),
      dateModified: f.updated,
      author: { "@type": "Organization", name: "PetPrep", url: absoluteUrl("/") },
      publisher: { "@type": "Organization", name: "PetPrep", url: absoluteUrl("/") },
      about: [{ "@type": "Thing", name: f.name[locale] }, { "@type": "Thing", name: species.name[locale].many }],
      citation: sources.map((s) => ({ "@type": "CreativeWork", name: s.title, url: s.url, publisher: { "@type": "Organization", name: s.publisher } })),
    },
    ...(faq.length ? [faqLd(faq)] : []),
    breadcrumbsLd([
      { name: dict.common.breadcrumbHome, path: pathFor(locale, "home") },
      { name: c.breadcrumb, path: careHref(locale) },
      { name: w.question, path: careSpeciesHref(locale, species) },
      { name: f.name[locale]!, path },
    ]),
  );
  return (
    <>
      <JsonLd data={ld} />
      <article className="container-page flex flex-col gap-10 pb-24 pt-10 sm:pt-14">
        <Crumbs
          locale={locale}
          items={[{ name: c.breadcrumb, href: careHref(locale) }, { name: species.name[locale].many, href: careSpeciesHref(locale, species) }, { name: f.name[locale]! }]}
        />
        <header className="flex max-w-3xl flex-col gap-5">
          <LevelBadge locale={locale} level={f.level} />
          <h1 className="h-display text-[clamp(34px,5vw,60px)]">{f.question[locale]}</h1>
          <p className="text-[20px] leading-relaxed">{f.answer[locale]}</p>
          <p className="text-sm text-muted">
            {c.food.updated}: <time dateTime={f.updated}>{formatDay(locale, f.updated)}</time>
          </p>
        </header>

        <div className="grid max-w-3xl gap-8">
          <Section id="why" title={c.food.why}><p className="text-[17px] leading-relaxed">{f.why[locale]}</p></Section>
          {f.signs?.[locale] ? (
            <Section id="signs" title={c.food.signs}>
              <ul className="grid gap-2 text-[17px] leading-relaxed">
                {f.signs[locale]!.map((s) => (
                  <li key={s} className="flex gap-3"><span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-graphite" />{s}</li>
                ))}
              </ul>
            </Section>
          ) : null}
          <Section id="what-to-do" title={c.food.whatToDo}>
            <p className={`rounded-[22px] p-5 text-[17px] leading-relaxed ${f.level === "toxic" || f.level === "dangerous" ? "bg-danger-tint" : "border border-line bg-white"}`}>{f.what_to_do[locale]}</p>
            {f.level === "toxic" || f.level === "dangerous" ? <EmergencyLink locale={locale} /> : null}
          </Section>
          {f.serving?.[locale] ? <Section id="serving" title={c.food.serving}><p className="text-[17px] leading-relaxed">{f.serving[locale]}</p></Section> : null}
          <aside aria-labelledby="for-kids" className="flex flex-col gap-2 rounded-[22px] bg-mint-tint p-5">
            <h2 id="for-kids" className="font-display text-[20px] font-bold">{c.food.forKids}</h2>
            <p className="text-[17px] leading-relaxed">{f.child[locale]}</p>
          </aside>
          {faq.length ? (
            <Section id="faq" title={c.food.faq}>
              <div className="flex flex-col gap-4">
                {faq.map((q) => (
                  <div key={q.q} className="flex flex-col gap-1">
                    <h3 className="text-[18px] font-bold">{q.q}</h3>
                    <p className="text-[17px] leading-relaxed text-muted">{q.a}</p>
                  </div>
                ))}
              </div>
            </Section>
          ) : null}
        </div>

        {related.length || others.length ? (
          <section aria-labelledby="related" className="flex flex-col gap-4">
            <h2 id="related" className="h-card text-[26px] leading-tight">{c.food.related}</h2>
            <ul className="flex flex-wrap gap-3">
              {related.map((r) => (
                <li key={r.slug}><Link href={foodHref(locale, r)} className="flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 hover:border-graphite">{r.name[locale]}</Link></li>
              ))}
              {others.map((o) => (
                <li key={`${o.species}-${o.slug}`}><Link href={foodHref(locale, o)} className="flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 hover:border-graphite">{o.question[locale]}</Link></li>
              ))}
            </ul>
            <Link href={careSpeciesHref(locale, species)} className="w-fit text-sm font-semibold underline">{c.food.backTo}: {w.question}</Link>
          </section>
        ) : null}

        <section aria-labelledby="sources" className="flex max-w-3xl flex-col gap-3">
          <h2 id="sources" className="h-card text-[24px] leading-tight">{c.food.sources}</h2>
          <ol className="grid list-decimal gap-2 pl-5 text-[15px] leading-relaxed">
            {sources.map((s) => (
              <li key={s.id}><a href={s.url} target="_blank" rel="noopener noreferrer" className="underline">{s.title}</a> — {s.publisher}</li>
            ))}
          </ol>
          <p className="rounded-[14px] bg-warn-tint px-4 py-3 text-sm leading-relaxed">{c.food.notVetReviewed}</p>
        </section>

        {species.id === "dog" ? <PlanningLinks locale={locale} /> : null}
        <ShopStrip locale={locale} placement="care_food" family />
        <AppCta locale={locale} speciesId={species.id} />
      </article>
    </>
  );
}

/* ─── links to "Before you get a dog" (Search Console 2026-12-17) ───────────── */

/**
 * Dog food pages bring most of the site's search traffic, while the hub and the breed quiz rank at positions 30–60:
 * two in-content links pass that weight on (the header link alone did not). Words are the hub's own card copy.
 */
function PlanningLinks({ locale }: { locale: Locale }) {
  const q = quizCopy[locale];
  const cards = [
    { href: quizPath(locale), title: q.cardQuizTitle, text: q.cardQuizText, cta: q.cardQuizCta },
    { href: quizHubPath(locale), title: q.cardWorkTitle, text: q.cardWorkText, cta: q.cardWorkCta },
  ];
  return (
    <section aria-labelledby="before-a-dog" className="flex max-w-3xl flex-col gap-3">
      <h2 id="before-a-dog" className="h-card text-[24px] leading-tight">
        <Link href={quizHubPath(locale)} className="hover:underline">{q.nav}</Link>
      </h2>
      <ul className="grid gap-3 sm:grid-cols-2">
        {cards.map((card) => (
          <li key={card.href}>
            <Link href={card.href} className="group flex h-full flex-col gap-2 rounded-[20px] border border-line bg-white p-4 hover:border-graphite">
              <span className="font-display text-[19px] font-bold group-hover:underline">{card.title}</span>
              <span className="text-[15px] leading-relaxed text-muted">{card.text}</span>
              <span className="mt-auto text-sm font-semibold">{card.cta} →</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ─── link from a breed page (David 2026-10-31) ──────────────────────────── */

/** "What can dogs eat?" box on every breed page of a species that has published foods. */
export function CareFoodLink({ locale, speciesId }: { locale: Locale; speciesId: string }) {
  const sp = careSpecies(locale).find((s) => s.id === speciesId);
  if (!sp) return null;
  const c = getCareCopy(locale);
  const w = speciesWords(locale, sp.id);
  return (
    <Link href={careSpeciesHref(locale, sp)} className="group flex max-w-3xl flex-col gap-1 rounded-[22px] border border-line bg-white p-5 hover:border-graphite">
      <span className="text-sm font-semibold text-muted">{c.hub.count(foodsOf(sp.id, locale).length)}</span>
      <span className="font-display text-[22px] font-bold group-hover:underline">{w.question}</span>
      <span className="leading-relaxed text-muted">{c.hub.foodsLead(w)}</span>
    </Link>
  );
}

/* ─── small pieces ───────────────────────────────────────────────────────── */

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-3">
      <h2 id={id} className="h-card text-[26px] leading-tight">{title}</h2>
      {children}
    </section>
  );
}

function Crumbs({ locale, items }: { locale: Locale; items: { name: string; href?: string }[] }) {
  const dict = getDictionary(locale);
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-2">
        <li><Link href={pathFor(locale, "home")} className="hover:text-graphite">{dict.common.breadcrumbHome}</Link></li>
        {items.map((it) => (
          <li key={it.name} className="flex items-center gap-2">
            <span aria-hidden="true">/</span>
            {it.href ? <Link href={it.href} className="hover:text-graphite">{it.name}</Link> : <span aria-current="page" className="font-medium text-graphite">{it.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

function Emergency({ locale }: { locale: Locale }) {
  const c = getCareCopy(locale);
  return (
    <aside className="flex max-w-3xl flex-col gap-1 rounded-[20px] bg-danger-tint px-5 py-4">
      <p className="font-display text-[18px] font-bold text-danger">{c.species.emergencyTitle}</p>
      <p className="leading-relaxed">{c.species.emergencyText}</p>
      <EmergencyLink locale={locale} />
    </aside>
  );
}

function AppCta({ locale, speciesId }: { locale: Locale; speciesId: string }) {
  const c = getCareCopy(locale);
  const dict = getDictionary(locale);
  return (
    <div className="flex flex-wrap items-start justify-between gap-6 rounded-[30px] bg-mint px-6 py-10 sm:px-10">
      <div className="flex max-w-md flex-col gap-2">
        <p className="font-display text-[26px] font-extrabold leading-tight tracking-[-0.02em] sm:text-[30px]">{c.food.simulates}</p>
        <p className="leading-relaxed">{c.food.simulatesText(speciesWords(locale, speciesId))}</p>
      </div>
      <div className="w-full max-w-[560px]"><StoreButtons locale={locale} dict={dict} section="care_cta" /></div>
    </div>
  );
}

/** Short card text: the answer without a bare "No." / "Ne." opener, up to the first full sentence. */
function summary(t: string): string {
  const sentences = t.match(/[^.!?]+[.!?]+(\s|$)/g)?.map((x) => x.trim()) ?? [t];
  const words = (x: string) => x.split(/\s+/).length;
  const first = sentences.find((x) => words(x) >= 4) ?? sentences.join(" ");
  return first;
}

/* ─── llms / markdown ────────────────────────────────────────────────────── */

export function careSpeciesMarkdown(locale: Locale, sp: Species): string {
  const c = getCareCopy(locale);
  const w = speciesWords(locale, sp.id);
  const foods = foodsOf(sp.id, locale);
  const out = [`# ${w.question}`, c.species.lead(w), `> ${c.food.notVetReviewed}`];
  for (const lv of levels) {
    const g = foods.filter((f) => f.level === lv);
    if (!g.length) continue;
    out.push(`## ${c.levels[lv].heading}`);
    for (const f of g) {
      const src = sourcesOf(f).map((s) => `[${s.publisher}](${s.url})`).join(", ");
      out.push(`### ${f.question[locale]}\n${f.answer[locale]} ${f.why[locale]}${f.signs?.[locale] ? `\n${c.food.signs}: ${f.signs[locale]!.join("; ")}.` : ""}\n${c.food.whatToDo}: ${f.what_to_do[locale]}\n${c.food.sources}: ${src}. ${absoluteUrl(foodHref(locale, f))}`);
    }
  }
  return out.join("\n\n");
}

export { careHref };

/* ─── emergency page: /care/emergency (M6-K1) ─────────────────────────────── */


/** Country names in the page language (any ISO-2 code; new countries need no words). */
function countryNames(locale: Locale, codes: string[]): Record<string, string> {
  const dn = new Intl.DisplayNames([locale], { type: "region" });
  return Object.fromEntries([...new Set(codes)].map((c) => [c, dn.of(c) ?? c]));
}

const countryOrder: Record<Locale, string[]> = { en: ["US", "GB", "AU", "SI", "HR"], sl: ["SI", "HR", "GB", "US", "AU"], de: ["DE", "SI", "HR", "GB", "US", "AU"], fr: ["FR", "SI", "HR", "GB", "US", "AU"], es: ["ES", "SI", "HR", "GB", "US", "AU"], it: ["IT", "SI", "HR", "GB", "US", "AU"], pt: ["PT", "SI", "HR", "GB", "US", "AU"], nl: ["NL", "SI", "HR", "GB", "US", "AU"], pl: ["PL", "SI", "HR", "GB", "US", "AU"], cs: ["CZ", "SI", "HR", "GB", "US", "AU"], hr: ["HR", "SI", "GB", "US", "AU"], sv: ["SE", "SI", "HR", "GB", "US", "AU"], da: ["DK", "SI", "HR", "GB", "US", "AU"], fi: ["FI", "SI", "HR", "GB", "US", "AU"], nb: ["NO", "SI", "HR", "GB", "US", "AU"] };

export const emergencyHref = (locale: Locale) => `${careHref(locale)}/${emergencySlug[locale]}`;
export const isEmergencySlug = (locale: Locale, slug: string) => slug === emergencySlug[locale];
export const emergencyParams = (locale: Locale) => [{ slug: pageSlugs.care[locale], species: emergencySlug[locale] }];

export function emergencyMetadata(locale: Locale): Metadata {
  const e = emergencyCopy[locale];
  return buildPathMetadata({
    locale,
    paths: Object.fromEntries(locales.map((l) => [l, emergencyHref(l)])) as Record<Locale, string>,
    title: e.metaTitle,
    description: e.description,
  });
}

export function EmergencyLink({ locale }: { locale: Locale }) {
  return (
    <Link href={emergencyHref(locale)} className="w-fit font-semibold text-danger underline">
      {emergencyCopy[locale].contactsTitle} →
    </Link>
  );
}

export function EmergencyPage({ locale }: { locale: Locale }) {
  const e = emergencyCopy[locale];
  const c = getCareCopy(locale);
  const dict = getDictionary(locale);
  const path = emergencyHref(locale);
  const order = countryOrder[locale];
  const list = [...contacts].sort((a, b) => order.indexOf(a.country) - order.indexOf(b.country));
  const allSources = [...new Map(steps.flatMap((s) => s.sources).map((s) => [s.url, s])).values()];
  // Show the visitor's language when the daily vet translation run has it, else the English `duty`.
  const vets = allVets().map((v) => ({ ...v, duty: v.duty_i18n?.[locale] ?? v.duty, duty_i18n: undefined }));
  const ld = graph(
    {
      "@type": "HowTo",
      "@id": `${absoluteUrl(path)}#howto`,
      name: e.title,
      description: e.description,
      inLanguage: locale,
      dateModified: emergencyUpdated,
      step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, text: s.text[locale] })),
      citation: allSources.map((s) => ({ "@type": "CreativeWork", name: s.publisher, url: s.url })),
    },
    breadcrumbsLd([
      { name: dict.common.breadcrumbHome, path: pathFor(locale, "home") },
      { name: c.breadcrumb, path: careHref(locale) },
      { name: e.title, path },
    ]),
  );
  return (
    <>
      <JsonLd data={ld} />
      <article className="container-page flex flex-col gap-12 pb-24 pt-10 sm:pt-14">
        <Crumbs locale={locale} items={[{ name: c.breadcrumb, href: careHref(locale) }, { name: e.crumb }]} />
        <header className="flex max-w-3xl flex-col gap-5">
          <p className="eyebrow">{e.eyebrow}</p>
          <h1 className="h-display text-[clamp(34px,5vw,60px)]">{e.title}</h1>
          <p className="rounded-[22px] bg-danger-tint p-5 text-[19px] font-medium leading-relaxed">{e.lead}</p>
          <p className="text-sm text-muted">{c.food.updated}: <time dateTime={emergencyUpdated}>{formatDay(locale, emergencyUpdated)}</time></p>
        </header>

        <section aria-labelledby="steps" className="flex max-w-3xl flex-col gap-4">
          <h2 id="steps" className="h-card text-[28px] leading-tight sm:text-[34px]">{e.stepsTitle}</h2>
          <ol className="grid gap-3">
            {steps.map((s, i) => (
              <li key={i} className="flex gap-4 rounded-[20px] border border-line bg-white p-4">
                <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-graphite font-display text-sm font-bold text-mint">{i + 1}</span>
                <span className="text-[17px] leading-relaxed">{s.text[locale]}</span>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="contacts" className="flex flex-col gap-4">
          <h2 id="contacts" className="h-card text-[28px] leading-tight sm:text-[34px]">{e.contactsTitle}</h2>
          <p className="max-w-3xl text-muted">{e.contactsIntro}</p>
          <ul className="grid gap-4 sm:grid-cols-2">
            {list.map((k: Contact) => (
              <li key={k.org} className="flex flex-col gap-2 rounded-[22px] border border-line bg-white p-5">
                <span className="text-sm font-semibold text-muted">{e.countries[k.country] ?? k.country} · {k.kind === "poison_line" ? e.poisonLine : e.emergencyVet}</span>
                <span className="font-display text-[19px] font-bold leading-snug">{k.org}</span>
                {k.phone ? (
                  <a href={`tel:${k.phone.replace(/[^\d+]/g, "")}`} className="w-fit font-display text-[26px] font-extrabold text-danger underline">{k.phone}</a>
                ) : (
                  <span className="font-semibold">{e.noPhone}</span>
                )}
                <span className="text-[15px] leading-relaxed">{k.hours[locale]}{k.fee ? ` · ${k.fee[locale]}` : ""}</span>
                {k.note ? <span className="text-[15px] leading-relaxed text-muted">{k.note[locale]}</span> : null}
                <a href={k.url} target="_blank" rel="noopener noreferrer" className="w-fit text-sm underline">{e.open}</a>
              </li>
            ))}
          </ul>
          <p className="max-w-3xl text-[15px] leading-relaxed">{e.elsewhere}</p>
        </section>

        {vets.length ? (
          <section aria-labelledby="vets" className="flex flex-col gap-4">
            <h2 id="vets" className="h-card text-[28px] leading-tight sm:text-[34px]">{e.vetsTitle}</h2>
            <p className="max-w-3xl text-muted">{e.vetsIntro}</p>
            {/* Totals computed from the data (David 2026-11-11), so they stay right as the nightly run adds entries. */}
            <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                vets.filter((v) => v.kind === "clinic").length,
                vets.filter((v) => v.kind === "duty_rota").length,
                vets.filter((v) => v.kind === "poison_line").length,
                new Set(vets.map((v) => v.country)).size,
              ].map((n, i) => (
                <div key={e.vetsStats[i]} className="flex flex-col-reverse gap-0.5 rounded-[18px] bg-white p-4">
                  <dt className="text-sm text-muted">{e.vetsStats[i]}</dt>
                  <dd className="h-card text-[28px] leading-none">{new Intl.NumberFormat(localeMeta[locale].intl).format(n)}</dd>
                </div>
              ))}
            </dl>
            <VetDirectory entries={vets} copy={{ ...e.vets, countries: countryNames(locale, vets.map((v) => v.country)) }} defaultCountry={localeMeta[locale].country} />
          </section>
        ) : null}

        <section aria-labelledby="sources" className="flex max-w-3xl flex-col gap-3">
          <h2 id="sources" className="h-card text-[24px] leading-tight">{e.sources}</h2>
          <ol className="grid list-decimal gap-2 pl-5 text-[15px] leading-relaxed">
            {allSources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="underline">{s.publisher}</a></li>)}
          </ol>
          <p className="rounded-[14px] bg-warn-tint px-4 py-3 text-sm leading-relaxed">{c.food.notVetReviewed}</p>
        </section>
      </article>
    </>
  );
}
