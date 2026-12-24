import { createHash } from "node:crypto";
import { SourceList } from "@/components/registry/SourceList";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppPromptHint } from "@/components/AppPromptHint";
import { compareSlug, isLocale, locales, pageSlugs, pathFor, salesSlugs, shopProductFromSlugs, type Locale } from "@/i18n/config";
import { assertGift, giftMetadata, ThanksPage } from "@/components/gift/GiftPages";
import { KitThanksPage, kitThanksMetadata } from "@/components/promise-kit/KitThanksPage";
import { giftThanksParams } from "@/lib/giftRoutes";
import { kitThanksParams, promiseKitConfig } from "@/lib/promiseKit";
import { getDictionary } from "@/content";
import { breedBySlug, breedsOf, registry, speciesBySlug, type Breed, type Species } from "@/content/registry/registry";
import { realCostLinkFor } from "@/lib/realCostRoutes";
import { ownerMistakes, breedHref, breedMetaDescription, breedMetaTitle, breedUpdated, buildBreedView, compareHref, formatDay, getRegistryCopy, portraitSrc, qaText, relatedBreeds, speciesHref } from "@/lib/registry/views";
import { buildPathMetadata } from "@/lib/seo";
import { breadcrumbsLd, breedPageLd, faqLd, graph } from "@/lib/jsonld";
import { JsonLd } from "@/components/JsonLd";
import { StoreButtons } from "@/components/Cta";
import { ShopStrip } from "@/components/shop/Storefront";
import { Cite, FactList, TagChips } from "@/components/registry/Facts";
import { CompareView } from "@/components/registry/CompareView";
import { ShareButton } from "@/components/registry/ShareButton";
import { PortraitColours } from "@/components/registry/PortraitColours";
import { absoluteUrl, liveStores } from "@/lib/site";
import { CareFoodLink, CareFoodPage, careFoodMetadata, careFoodParams, resolveCareFood } from "@/components/care/CarePages";
import { isCareSlug } from "@/content/care/care";
import { groomers } from "@/content/groomers";
import { groomersFor, salonLocale, townsOf } from "@/lib/groomers";
import { CoatCareSalons } from "@/components/registry/CoatCareSalons";

export const dynamicParams = false;

/** Every breed of every species, plus the comparison page of each species (same segment). */
export function generateStaticParams({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) return [];
  const locale = params.locale;
  const register: { slug: string; species: string; breed: string }[] = registry.species.flatMap((s) => [
    ...breedsOf(s.id).map((b) => ({ slug: pageSlugs.animals[locale], species: s.slug[locale], breed: b.slug[locale] })),
    { slug: pageSlugs.animals[locale], species: s.slug[locale], breed: compareSlug[locale] },
  ]);
  // Thank-you pages of the shop products (`/<shop>/<product>/<thanks>`, since 2026-12-07), each only while its switch is on.
  return [...register, ...careFoodParams(locale), ...giftThanksParams(locale), ...kitThanksParams(locale, promiseKitConfig().enabled)];
}

/** `/<shop>/<product>/<thanks>` → which product's thank-you page, or undefined. */
function shopThanks(locale: string, slug: string, product: string, last: string): "gift" | "promiseKit" | undefined {
  if (!isLocale(locale) || last !== salesSlugs.giftThanks[locale]) return undefined;
  return shopProductFromSlugs(locale, slug, product);
}

type Resolved = { locale: Locale; species: Species; breed: Breed | null };

function resolve(localeParam: string, slug: string, speciesSlug: string, breedSlug: string): Resolved | undefined {
  if (!isLocale(localeParam) || slug !== pageSlugs.animals[localeParam]) return undefined;
  const species = speciesBySlug(localeParam, speciesSlug);
  if (!species) return undefined;
  if (breedSlug === compareSlug[localeParam]) return { locale: localeParam, species, breed: null };
  const breed = breedBySlug(species.id, localeParam, breedSlug);
  return breed ? { locale: localeParam, species, breed } : undefined;
}

const each = (fn: (l: Locale) => string) => Object.fromEntries(locales.map((l) => [l, fn(l)])) as Record<Locale, string>;

export async function generateMetadata({ params }: PageProps<"/[locale]/[slug]/[species]/[breed]">): Promise<Metadata> {
  const p = await params;
  const thanks = shopThanks(p.locale, p.slug, p.species, p.breed);
  if (thanks && isLocale(p.locale)) return thanks === "gift" ? giftMetadata("thanks", p.locale) : kitThanksMetadata(p.locale);
  if (isLocale(p.locale) && isCareSlug(p.locale, p.slug)) {
    const cf = resolveCareFood(p.locale, p.species, p.breed);
    return cf ? careFoodMetadata(p.locale, cf.food) : {};
  }
  const r = resolve(p.locale, p.slug, p.species, p.breed);
  if (!r) return {};
  const c = getRegistryCopy(r.locale);
  const sp = r.species;
  if (!r.breed) {
    return buildPathMetadata({
      locale: r.locale,
      paths: each((l) => compareHref(l, sp)),
      title: c.compare.metaTitle(sp.name[r.locale].many),
      description: c.compare.intro,
      noIndex: true,
      image: { path: `${speciesHref(r.locale, sp)}/opengraph-image`, width: 1200, height: 630, alt: c.compare.metaTitle(sp.name[r.locale].many) },
    });
  }
  const b = r.breed;
  // Share image: a branded card with the breed's AI portrait (/og/<species>/<breed>.<locale>.png).
  // `?v=` changes with what the card shows, so social networks (which cache by URL) refetch it.
  const version = createHash("sha256")
    .update(JSON.stringify([b.name[r.locale], b.availability, b.facets, b.portrait ? portraitSrc(b, b.portrait) : null, breedUpdated(b), c.page.og]))
    .digest("hex")
    .slice(0, 10);
  const image = { path: `/og/${sp.id}/${b.id}.${r.locale}.png?v=${version}`, width: 1200, height: 630, alt: `${b.name[r.locale]} — ${c.page.og.lead}` };
  return buildPathMetadata({
    locale: r.locale,
    paths: each((l) => breedHref(l, b)),
    title: breedMetaTitle(r.locale, b),
    description: breedMetaDescription(r.locale, b),
    image,
  });
}

const portraitFigure = "-mt-4 mb-12 flex max-w-xl flex-col gap-2 sm:mb-14";
const portraitSizes = "(min-width: 640px) 576px, calc(100vw - 40px)";

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-3 rounded-[22px] border border-line bg-white p-6">
      <h3 className="h-card text-xl">{title}</h3>
      {children}
    </section>
  );
}

function Crumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((it, i) => (
          <li key={it.name} className="flex items-center gap-2">
            {i > 0 ? <span aria-hidden="true">/</span> : null}
            {it.href ? (
              <Link href={it.href} className="hover:text-graphite">{it.name}</Link>
            ) : (
              <span aria-current="page" className="font-medium text-graphite">{it.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default async function BreedOrComparePage({ params }: PageProps<"/[locale]/[slug]/[species]/[breed]">) {
  const p = await params;
  const thanks = shopThanks(p.locale, p.slug, p.species, p.breed);
  if (thanks && isLocale(p.locale)) return <><AppPromptHint variant="none" />{thanks === "gift" ? <ThanksPage lang={assertGift(p.locale)} /> : <KitThanksPage locale={p.locale} />}</>;
  if (isLocale(p.locale) && isCareSlug(p.locale, p.slug)) {
    const cf = resolveCareFood(p.locale, p.species, p.breed);
    if (!cf) notFound();
    return <><AppPromptHint variant="care" /><CareFoodPage locale={p.locale} species={cf.species} food={cf.food} /></>;
  }
  const r = resolve(p.locale, p.slug, p.species, p.breed);
  if (!r) notFound();
  const { locale, species } = r;
  const dict = getDictionary(locale);
  const c = getRegistryCopy(locale);
  const many = species.name[locale].many;
  const animals = { name: dict.pages.animals.navLabel ?? dict.pages.animals.eyebrow, href: pathFor(locale, "animals") };
  const home = { name: dict.common.breadcrumbHome, href: pathFor(locale, "home") };
  const catalogue = { name: many, href: speciesHref(locale, species) };

  if (!r.breed) {
    return (
      <div className="container-page pb-24 pt-10 sm:pt-14">
        <Crumbs items={[home, animals, catalogue, { name: c.catalogue.compareGo }]} />
        <header className="mb-8 flex max-w-4xl flex-col gap-4">
          <p className="eyebrow">{c.catalogue.eyebrow}</p>
          <h1 className="h-display text-[clamp(34px,5vw,60px)]">{c.compare.title(many)}</h1>
          <p className="max-w-3xl text-[18px] leading-relaxed text-muted">{c.compare.intro}</p>
        </header>
        <CompareView
          dataUrl={`/registry/${species.id}/compare.${locale}.json`}
          catalogueHref={speciesHref(locale, species)}
          strings={{ pick: c.compare.pick, back: c.compare.back, remove: c.compare.remove, note: c.compare.note, loading: c.catalogue.loading }}
        />
        <noscript>
          <p className="mt-6 text-[15px]">
            <Link href={speciesHref(locale, species)} className="underline">{c.compare.back}</Link>
          </p>
        </noscript>
      </div>
    );
  }

  const v = buildBreedView(locale, r.breed);
  // Build-time date filter (the site is rebuilt daily); the client filters again on the visitor's day.
  const coatSalons = v.coatCare && salonLocale(locale) ? groomersFor(groomers, r.breed.id, v.coatCare.kinds, new Date().toISOString().slice(0, 10)) : [];
  const related = relatedBreeds(r.breed);
  const labels = registry.suitability_labels[locale];
  const cite = c.page.sourceLabel;
  const breed = r.breed;
  const mistakes = ownerMistakes(locale, breed);
  // »How much work is a dog?« (M6-S04): every dog breed since M6-S07 (David 2026-11-16), all 15 languages (M6-S08).
  const realCost = realCostLinkFor(locale, breed);

  const ld = graph(
    breedPageLd({
      locale,
      path: v.href,
      title: breedMetaTitle(locale, r.breed),
      description: breedMetaDescription(locale, r.breed),
      breedName: v.name,
      alternateNames: [...locales.filter((l) => l !== locale).map((l) => breed.name[l]), ...locales.flatMap((l) => breed.synonyms[l] ?? [])].filter(
        (n, i, all) => n && n.toLowerCase() !== v.name.toLowerCase() && all.findIndex((x) => x.toLowerCase() === n.toLowerCase()) === i,
      ),
      sameAs: r.breed.same_as ?? [],
      image: v.portrait?.src,
      sources: v.sources,
      dateModified: breedUpdated(r.breed),
    }),
    ...(v.faq.length ? [faqLd(v.faq.map((a) => ({ q: a.q, a: qaText(locale, a) })))] : []),
    breadcrumbsLd([
      { name: home.name, path: home.href },
      { name: animals.name, path: animals.href },
      { name: many, path: catalogue.href },
      { name: v.name, path: v.href },
    ]),
  );

  return (
    <>
      <JsonLd data={ld} />
      <AppPromptHint variant="breed" breed={{ id: breed.id, name: breed.name[locale], species: r.species.id as "dog" | "cat", image: v.portrait?.src }} />
      <div className="container-page pb-24 pt-10 sm:pt-14">
        <Crumbs items={[home, animals, catalogue, { name: v.name }]} />

        <header className="mb-12 flex max-w-4xl flex-col gap-5 sm:mb-14">
          <p className="eyebrow flex flex-wrap items-center gap-3">
            {c.page.eyebrow} · {species.name[locale].one}
            <span className={`rounded-full px-2.5 py-1 text-[11px] tracking-[0.08em] ${v.availability.key === "in_app" ? "bg-graphite text-mint" : "bg-white text-graphite ring-1 ring-line"}`}>
              {v.availability.label}
            </span>
          </p>
          <h1 className="h-display text-[clamp(40px,6vw,72px)]">{v.name}</h1>
          {v.aka ? <p className="-mt-2 text-[17px] text-muted">{v.aka}</p> : null}
          {v.intro.length ? (
            <div className="flex max-w-3xl flex-col gap-4 text-[19px] leading-relaxed text-[#2a312d]">
              {v.intro.map((t) => <p key={t}>{t}</p>)}
            </div>
          ) : (
            <p className="max-w-3xl text-[19px] leading-relaxed text-[#2a312d]">{c.page.metaDescription(v.name, species.name[locale].one)}</p>
          )}
          <p className="max-w-3xl rounded-[14px] bg-mint-tint px-4 py-3 text-sm leading-relaxed">{v.availability.text}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <ShareButton
              url={absoluteUrl(v.href)}
              text={c.page.share.text(v.name)}
              subject={c.page.share.emailSubject(v.name)}
              strings={{
                button: c.page.share.button,
                title: c.page.share.title,
                copy: c.page.share.copy,
                copied: c.page.share.copied,
                linkLabel: c.page.share.linkLabel,
                more: c.page.share.more,
                on: c.page.share.on("{network}"),
              }}
            />
            <p className="text-sm text-muted">
              {c.page.updated}: <time dateTime={v.updated}>{formatDay(locale, v.updated)}</time>
            </p>
          </div>
        </header>

        {v.portrait?.colours ? (
          <PortraitColours
            colours={v.portrait.colours.items}
            defaultKey={v.portrait.colours.defaultKey}
            legend={v.portrait.colours.legend}
            caption={v.portrait.caption}
            width={v.portrait.width}
            height={v.portrait.height}
            sizes={portraitSizes}
            className={portraitFigure}
          />
        ) : v.portrait ? (
          <figure className={portraitFigure}>
            <Image
              src={v.portrait.src}
              width={v.portrait.width}
              height={v.portrait.height}
              alt={v.portrait.alt}
              preload
              sizes={portraitSizes}
              className="h-auto w-full rounded-[22px] bg-white ring-1 ring-line"
            />
            <figcaption className="text-[13px] text-muted">{v.portrait.caption}</figcaption>
          </figure>
        ) : null}

        {realCost ? (
          <aside aria-labelledby="real-cost" className="mb-16 flex max-w-4xl flex-col gap-3 rounded-[22px] bg-mint-tint p-6 sm:mb-20 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <div className="flex flex-col gap-2">
              <h2 id="real-cost" className="h-card text-[22px] leading-tight sm:text-[24px]">{realCost.title}</h2>
              <p className="text-[16px] leading-relaxed text-[#2a312d]">{realCost.text}</p>
            </div>
            <Link href={realCost.href} className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-xl bg-graphite px-5 text-[15px] font-semibold text-white hover:opacity-90">
              {realCost.cta}
            </Link>
          </aside>
        ) : null}

        {v.glance.length ? (
          <section aria-labelledby="glance" className="mb-16 flex max-w-4xl flex-col gap-4 sm:mb-20">
            <h2 id="glance" className="h-card text-[24px] leading-tight sm:text-[28px]">{c.page.glanceTitle}</h2>
            <dl className="grid gap-x-6 gap-y-3 rounded-[22px] border border-line bg-white p-5 text-[15px] leading-relaxed sm:grid-cols-[max-content_1fr] sm:p-6">
              {v.glance.map((row) => (
                <div key={row.key} className="contents">
                  <dt className="font-semibold">{row.label}</dt>
                  <dd className="text-[#2a312d]">
                    {row.values.map((l, i) => (
                      <span key={l.text + i}>
                        {i > 0 ? "; " : null}
                        {l.text}
                        <Cite sources={l.sources} sourceLabel={cite} />
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="text-sm text-muted">{c.page.glanceNote}</p>
          </section>
        ) : null}

        <div className="flex flex-col gap-16 sm:gap-20">
          <section aria-labelledby="suits" className="flex flex-col gap-5">
            <h2 id="suits" className="h-card text-[28px] leading-tight sm:text-[34px]">{c.page.suitabilityTitle}</h2>
            {v.suits.length || v.consider.length ? (
              <>
                {/* Like the app's picker: a group without a sourced tag is not shown (Pembroke Welsh Corgi has no "suits" tag). */}
                <div className={`grid gap-4 ${v.suits.length && v.consider.length ? "md:grid-cols-2" : ""}`}>
                  {v.suits.length ? (
                    <div className="flex flex-col gap-3 rounded-[22px] border border-line bg-white p-6">
                      <h3 className="text-sm font-semibold">{labels.suits_title}</h3>
                      <TagChips tags={v.suits} tone="suits" sourceLabel={cite} />
                    </div>
                  ) : null}
                  {v.consider.length ? (
                    <div className="flex flex-col gap-3 rounded-[22px] border border-line bg-white p-6">
                      <h3 className="text-sm font-semibold">{labels.consider_title}</h3>
                      <TagChips tags={v.consider} tone="consider" sourceLabel={cite} />
                    </div>
                  ) : null}
                </div>
                <p className="max-w-3xl text-sm leading-relaxed text-muted">{c.page.suitabilityNote}</p>
              </>
            ) : (
              <p className="text-[15px] text-muted">{c.page.suitabilityNone}</p>
            )}
          </section>

          {v.coatCare ? (
            // Groomer listings (M6-G01): advice always, salons only where they exist, never in the app.
            <section aria-labelledby="coat-care" className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <h2 id="coat-care" className="h-card text-[28px] leading-tight sm:text-[34px]">{c.page.coatCare.title}</h2>
                <p className="max-w-3xl text-[17px] leading-relaxed text-muted">{c.page.coatCare.intro}</p>
              </div>
              <div className="flex max-w-4xl flex-col gap-4 rounded-[22px] border border-line bg-white p-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <h3 className="text-sm font-semibold">{c.page.coatCare.pro}</h3>
                    <FactList lines={v.coatCare.pro} empty={c.page.noData} sourceLabel={cite} />
                  </div>
                  {v.coatCare.home.length ? (
                    <div className="flex flex-col gap-2">
                      <h3 className="text-sm font-semibold">{c.page.coatCare.home}</h3>
                      <FactList lines={v.coatCare.home} empty={c.page.noData} sourceLabel={cite} />
                    </div>
                  ) : null}
                </div>
                {coatSalons.length ? (
                  <CoatCareSalons
                    groomers={coatSalons}
                    locale={locale}
                    strings={{
                      salons: c.page.coatCare.salons,
                      otherTown: c.page.coatCare.otherTown,
                      featured: c.page.coatCare.featured,
                      label: c.page.coatCare.label,
                      call: c.page.coatCare.call,
                      website: c.page.coatCare.website,
                      allIn: Object.fromEntries(townsOf(coatSalons, locale).map((t) => [t.town, c.page.coatCare.allIn(t.town, t.count)])),
                    }}
                  />
                ) : null}
                <p className="text-sm text-muted">
                  <Link href={pathFor(locale, "partners")} className="underline underline-offset-4 hover:text-graphite">
                    {c.page.coatCare.join}
                  </Link>
                </p>
              </div>
            </section>
          ) : null}

          <section aria-labelledby="needs" className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <h2 id="needs" className="h-card text-[28px] leading-tight sm:text-[34px]">{c.page.needsTitle}</h2>
              <p className="max-w-3xl text-[17px] leading-relaxed text-muted">{c.page.needsIntro(species.id)}</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {v.groups.map((g) => (
                <Card key={g.key} title={g.title}>
                  {g.lines.length ? <FactList lines={g.lines} empty={c.page.noData} sourceLabel={cite} /> : null}
                  {g.general.length ? (
                    <>
                      <p className="text-sm text-muted">{c.page.general(many)}</p>
                      <FactList lines={g.general} empty={c.page.noData} sourceLabel={cite} />
                    </>
                  ) : null}
                </Card>
              ))}
            </div>
          </section>

          {v.faq.length ? (
            <section aria-labelledby="qa" className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <h2 id="qa" className="h-card text-[28px] leading-tight sm:text-[34px]">{c.page.qa.title}</h2>
                <p className="max-w-3xl text-[15px] leading-relaxed text-muted">{c.page.qa.intro}</p>
              </div>
              <div className="flex max-w-4xl flex-col divide-y divide-line rounded-[22px] border border-line bg-white">
                {v.faq.map((a) => (
                  <div key={a.q} className="flex flex-col gap-2 px-5 py-5 sm:px-6">
                    <h3 className="text-[17px] font-semibold">{a.q}</h3>
                    <p className="text-[15px] leading-relaxed text-[#2a312d]">
                      {a.lead}{" "}
                      {a.items.map((l, i) => (
                        <span key={l.text + i}>
                          {i > 0 ? c.page.qa.join : null}
                          {l.text}
                          <Cite sources={l.sources} sourceLabel={cite} />
                        </span>
                      ))}
                      .
                      {a.tail ? (
                        <>
                          {" "}
                          {a.tail.lead}{" "}
                          {a.tail.items.map((l, i) => (
                            <span key={l.text + i}>
                              {i > 0 ? c.page.qa.join : null}
                              {l.text}
                              <Cite sources={l.sources} sourceLabel={cite} />
                            </span>
                          ))}
                          .
                        </>
                      ) : null}
                      {a.note ? ` ${a.note}` : null}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          <section aria-labelledby="simulation" className="on-dark flex flex-col gap-6 rounded-[30px] bg-graphite px-5 py-10 text-fog sm:px-10">
            <div className="flex flex-col gap-3">
              <p className="w-fit rounded-full bg-mint px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.1em] text-graphite">{c.page.simBadge}</p>
              <h2 id="simulation" className="h-card text-[28px] leading-tight sm:text-[34px]">{c.page.simTitle}</h2>
              <p className="max-w-3xl text-[17px] leading-relaxed text-muted-dark">{v.game ? c.page.simIntro : c.page.simInfoOnly}</p>
            </div>
            {v.game ? (
              <>
                <div className="overflow-x-auto rounded-[22px] bg-graphite-2" tabIndex={0} role="region" aria-labelledby="simulation">
                  <table className="w-full min-w-[560px] border-collapse text-left text-[15px]">
                    <thead>
                      <tr className="border-b border-graphite-3 text-sm text-muted-dark">
                        <th scope="col" className="p-4 font-semibold">{c.page.simTable.stage}</th>
                        <th scope="col" className="p-4 font-semibold">{c.page.simTable.starts}</th>
                        <th scope="col" className="p-4 font-semibold">{c.page.simTable.meals}</th>
                        <th scope="col" className="p-4 font-semibold">{v.game.activityHeader}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {v.game.rows.map((row) => (
                        <tr key={row.stage} className="border-b border-graphite-3 align-top last:border-0">
                          <th scope="row" className="p-4 font-display text-base font-bold">{row.stage}</th>
                          <td className="p-4">{row.starts}</td>
                          <td className="p-4">{row.meals}</td>
                          <td className="p-4">{row.activity}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <ul className="grid max-w-4xl gap-2.5 text-[16px] leading-relaxed">
                  {v.game.rules.map((t) => (
                    <li key={t} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
                      {t}
                    </li>
                  ))}
                </ul>
                <p className="text-sm leading-relaxed text-muted-dark">
                  {c.page.simDecisions}
                  <Cite sources={v.game.basis} sourceLabel={cite} dark />
                </p>
              </>
            ) : null}
          </section>

          {mistakes.length ? (
            <section aria-labelledby="mistakes" className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <h2 id="mistakes" className="h-card text-[28px] leading-tight sm:text-[34px]">{c.mistakes.title(v.name)}</h2>
                <p className="max-w-3xl text-[17px] leading-relaxed text-muted">{c.mistakes.intro}</p>
              </div>
              <ol className="grid gap-3 sm:grid-cols-2">
                {mistakes.map((mk, i) => (
                  <li key={mk.key} className="flex gap-4 rounded-[20px] border border-line bg-white p-5">
                    <span aria-hidden="true" className="font-display text-[28px] font-extrabold leading-none text-danger">{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex flex-col gap-1.5">
                      <span className="font-display text-[19px] font-bold leading-snug">{mk.title}</span>
                      <span className="text-[16px] leading-relaxed">
                        {mk.text}
                        <Cite sources={mk.sources} sourceLabel={cite} />
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
              <p className="max-w-3xl rounded-[14px] bg-mint-tint px-4 py-3 text-[15px] leading-relaxed">{c.mistakes.practise}</p>
            </section>
          ) : null}

          <CareFoodLink locale={locale} speciesId={species.id} />

          <section aria-labelledby="health" className="flex flex-col gap-4">
            <h2 id="health" className="h-card text-[28px] leading-tight sm:text-[34px]">{c.page.healthTitle}</h2>
            <p className="max-w-3xl rounded-[14px] bg-warn-tint px-4 py-3 text-sm font-medium leading-relaxed">{c.page.healthNote}</p>
            <div className="max-w-3xl">
              <FactList lines={v.health} empty={c.page.healthNone} sourceLabel={cite} />
            </div>
          </section>

          <section aria-labelledby="before-you-buy" className="flex flex-col gap-5">
            <h2 id="before-you-buy" className="h-card text-[28px] leading-tight sm:text-[34px]">{c.page.checklistTitle}</h2>
            <p className="max-w-3xl text-[17px] leading-relaxed text-muted">{c.page.checklistIntro(species.id)}</p>
            {v.checklist.general.length ? (
              <div className="flex max-w-3xl flex-col gap-3">
                <h3 className="text-[19px] font-bold">{c.page.checklistGeneralTitle}</h3>
                <FactList lines={v.checklist.general} empty="" sourceLabel={cite} />
              </div>
            ) : null}
            {v.checklist.national.length ? (
              <div className="flex max-w-3xl flex-col gap-3 rounded-[18px] border border-line bg-white p-5">
                <h3 className="text-[19px] font-bold">{c.page.checklistCountry.title}</h3>
                <FactList lines={v.checklist.national} empty="" sourceLabel={cite} />
              </div>
            ) : c.page.checklistLocalNote ? (
              <p className="max-w-3xl text-[15px] leading-relaxed text-muted">{c.page.checklistLocalNote}</p>
            ) : null}
            <div className="flex max-w-3xl flex-col gap-3">
              <h3 className="text-[19px] font-bold">{c.page.checklistTestsTitle}</h3>
              {v.checklist.status ? (
                v.checklist.statusSources.length ? (
                  <FactList lines={[{ text: v.checklist.status, sources: v.checklist.statusSources }]} empty="" sourceLabel={cite} />
                ) : (
                  <p className="text-[15px] leading-relaxed">{v.checklist.status}</p>
                )
              ) : null}
              {v.checklist.groups.map((g) => (
                <div key={g.level} className="flex flex-col gap-2">
                  <h4 className="text-[15px] font-semibold text-muted">{g.title}</h4>
                  <FactList lines={g.lines} empty="" sourceLabel={cite} />
                </div>
              ))}
              {v.checklist.groups.length ? (
                <p className="rounded-[14px] bg-mint-tint px-4 py-3 text-sm leading-relaxed">{c.page.checklistUkNote(species.id)}</p>
              ) : null}
            </div>
          </section>

          {related.length ? (
            <section aria-labelledby="related" className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <h2 id="related" className="h-card text-[28px] leading-tight sm:text-[34px]">{c.page.related.title}</h2>
                <p className="max-w-3xl text-[15px] leading-relaxed text-muted">{c.page.related.intro(many)}</p>
              </div>
              <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {related.map((o) => (
                  <li key={o.id}>
                    <Link href={breedHref(locale, o)} className="group flex h-full flex-col gap-3 rounded-[22px] border border-line bg-white p-3 hover:border-graphite">
                      {o.portrait ? (
                        <Image
                          src={portraitSrc(o, o.portrait)}
                          width={o.portrait.width}
                          height={o.portrait.height}
                          alt=""
                          sizes="(min-width: 768px) 220px, 45vw"
                          className="aspect-square h-auto w-full rounded-[16px] bg-fog object-cover"
                        />
                      ) : null}
                      <span className="px-1 pb-1 font-display text-[17px] font-bold leading-tight group-hover:underline">{o.name[locale]}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <section aria-labelledby="sources" className="flex flex-col gap-4">
            <h2 id="sources" className="h-card text-[28px] leading-tight sm:text-[34px]">{c.page.sourcesTitle}</h2>
            <p className="max-w-3xl text-[15px] leading-relaxed text-muted">{c.page.sourcesIntro}</p>
            <SourceList sources={v.sources.map((s) => ({ id: s.id, publisher: s.publisher, title: s.title, url: s.url }))} showAll={c.page.sourcesAll} showFewer={c.page.sourcesFewer} />
          </section>

          <p className="max-w-3xl text-sm leading-relaxed text-muted">{c.page.disclaimer}</p>

          <nav aria-label={c.page.eyebrow} className="flex flex-wrap gap-3">
            <Link href={catalogue.href} className="btn btn-secondary">
              <span aria-hidden="true">←</span> {c.page.backTo(many)}
            </Link>
            {breedsOf(species.id).length > 1 ? (
              <Link href={`${catalogue.href}?b=${encodeURIComponent(r.breed.slug[locale])}`} className="btn btn-secondary">
                {c.page.compareWith}
              </Link>
            ) : null}
          </nav>
        </div>

        <div className="mt-20"><ShopStrip locale={locale} placement="breed" family /></div>

        <div className="mt-14 flex flex-wrap items-start justify-between gap-6 rounded-[30px] bg-mint px-6 py-10 sm:px-10">
          <div className="flex max-w-md flex-col gap-2">
            <p className="font-display text-[28px] font-extrabold leading-tight tracking-[-0.02em] sm:text-[34px]">{dict.home.final.title}</p>
            <p className="leading-relaxed">{liveStores ? dict.home.final.text : dict.earlyAccess.text}</p>
          </div>
          <div className="w-full max-w-[560px]"><StoreButtons locale={locale} dict={dict} section="breed_cta" breed={{ id: breed.id, name: breed.name[locale], species: r.species.id as "dog" | "cat" }} /></div>
        </div>
      </div>
    </>
  );
}
