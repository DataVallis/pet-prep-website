import { pathFor, type Locale } from "@/i18n/config";
import { KockicaCookieTable } from "@/components/KockicaCookieTable";
import type { Block, Dictionary } from "@/content/types";
import { companyAddress, companyIdLabels, companyTaxId, fillPlaceholders } from "@/content";
import { site } from "@/lib/site";
import { ContactCards } from "./ContactCards";
import { AnimalsHub } from "./registry/AnimalsHub";
import { CareHub } from "@/components/care/CarePages";
import { ColoringHub } from "@/components/coloring/ColoringPages";
import { KidsHub } from "@/components/kids/Kids";
import { Faq } from "./Faq";
import { Pricing } from "./Pricing";
import { ShopStrip } from "./shop/Storefront";
import { Screen } from "./Screen";
import { RichText } from "./RichText";
import { partnerCopy } from "@/content/partners";
import { PartnerInquiryForm } from "./PartnerInquiryForm";
import { PartnerStatsBlock } from "./PartnerStatsBlock";

const tagDot: Record<string, string> = { ok: "bg-ok", warn: "bg-warn-fill", danger: "bg-danger" };
const tagBg: Record<string, string> = { ok: "bg-mint-tint", warn: "bg-warn-tint", danger: "bg-danger-tint" };
const mediaBg: Record<string, string> = { fog: "bg-fog", mint: "bg-mint", graphite: "bg-graphite" };

function Heading({ children }: { children?: string }) {
  if (!children) return null;
  return <h2 className="h-card text-[28px] leading-tight sm:text-[34px]">{children}</h2>;
}

function Intro({ children, locale }: { children?: string; locale: Locale }) {
  if (!children) return null;
  return (
    <p className="max-w-3xl text-[17px] leading-relaxed text-muted">
      <RichText text={children} locale={locale} />
    </p>
  );
}

/** The operator's legal identity as a definition list (footer-independent, quotable). */
export function CompanyDetails({ locale }: { locale: Locale }) {
  const c = site.company;
  const l = companyIdLabels[locale];
  const rows: [string, React.ReactNode][] = [
    [l.legalName, c.legalName],
    [l.address, companyAddress(locale)],
    companyTaxId(locale),
    [l.registration, c.registrationNumber],
    [l.web, <a key="w" href={c.url} className="rich-link" target="_blank" rel="noopener noreferrer">{c.url.replace(/^https:\/\/(www\.)?/, "")}</a>],
  ];
  return (
    <dl className="grid max-w-3xl gap-x-6 gap-y-2 rounded-[22px] border border-line bg-white p-6 text-[15px] sm:grid-cols-[max-content_1fr]">
      {rows.map(([k, v]) => (
        <div key={k} className="contents">
          <dt className="font-semibold">{k}</dt>
          <dd className="text-[#2a312d]">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function Tick() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-0.5 shrink-0 text-mint-text">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

/** A table whose last column is a price: cards on phones, a table from `sm` up. Roles keep the table semantics when CSS changes `display`. */
function PriceList({ block: b, locale }: { block: Extract<Block, { type: "table" }>; locale: Locale }) {
  return (
    <section id={b.id} className="flex scroll-mt-24 flex-col gap-5">
      <Heading>{b.heading}</Heading>
      <Intro locale={locale}>{b.intro}</Intro>
      <div className="overflow-hidden rounded-[22px] border border-line bg-white">
        <table role="table" className="block w-full border-collapse text-left text-[15px] sm:table">
          <thead role="rowgroup" className="sr-only sm:not-sr-only sm:table-header-group">
            <tr role="row" className="border-b border-line bg-fog/60">
              {b.head.map((h) => <th key={h} role="columnheader" scope="col" className="px-5 py-3.5 font-semibold">{h}</th>)}
            </tr>
          </thead>
          <tbody role="rowgroup" className="block sm:table-row-group">
            {b.rows.map((r) => {
              const [price, label] = r[r.length - 1].split(" · ");
              return (
                <tr key={r[0]} role="row" className="flex flex-col gap-1.5 border-b border-line px-5 py-4 last:border-0 sm:table-row sm:p-0">
                  <th role="rowheader" scope="row" className="font-semibold sm:w-[24%] sm:px-5 sm:py-3.5">{r[0]}</th>
                  {r.slice(1, -1).map((c) => <td key={c} role="cell" className="text-muted sm:px-5 sm:py-3.5">{c}</td>)}
                  <td role="cell" className="sm:w-[30%] sm:px-5 sm:py-3.5">
                    <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                      <span className="font-semibold">{price}</span>
                      {label ? <span className="rounded-full bg-mint-tint px-2.5 py-0.5 text-xs font-semibold text-mint-text">{label}</span> : null}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {b.note ? <p className="max-w-3xl text-sm leading-relaxed text-muted"><RichText text={b.note} locale={locale} /></p> : null}
    </section>
  );
}

export function Blocks({ blocks, locale, dict }: { blocks: Block[]; locale: Locale; dict: Dictionary }) {
  return (
    <div className="flex flex-col gap-16 sm:gap-20">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "prose":
            return (
              <section key={i} id={b.id} className="flex scroll-mt-24 flex-col gap-4">
                <Heading>{b.heading}</Heading>
                <div className="flex max-w-3xl flex-col gap-4 text-[17px] leading-relaxed text-[#2a312d]">
                  {b.paragraphs.map((p) => <p key={p}><RichText text={p} locale={locale} /></p>)}
                </div>
              </section>
            );
          case "letter":
            return (
              <section key={i} id={b.id} className="scroll-mt-24 rounded-[30px] border border-line bg-white px-6 py-10 sm:px-10">
                <div className="grid max-w-4xl gap-8 sm:grid-cols-[140px_1fr] sm:gap-10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={b.photo.src} alt={b.photo.alt} width={140} height={140} loading="lazy" className="h-[112px] w-[112px] rounded-full sm:h-[140px] sm:w-[140px]" />
                  <div className="flex flex-col gap-4">
                    <Heading>{b.heading}</Heading>
                    <div className="flex max-w-3xl flex-col gap-4 text-[17px] leading-relaxed text-[#2a312d]">
                      {b.paragraphs.map((p) => <p key={p}><RichText text={p} locale={locale} /></p>)}
                    </div>
                    <p className="mt-2 flex flex-col">
                      <span className="font-display text-[20px] font-extrabold">{b.signature}</span>
                      <span className="text-sm text-muted">{b.role}</span>
                    </p>
                  </div>
                </div>
              </section>
            );
          case "memorial":
            return (
              <section key={i} id={b.id} className="scroll-mt-24 px-6 sm:px-10">
                <div className="flex flex-col gap-8">
                  <div className="flex flex-col gap-4">
                    <Heading>{b.heading}</Heading>
                    <div className="flex max-w-3xl flex-col gap-3 text-[17px] leading-relaxed text-[#2a312d]">
                      {b.paragraphs.map((p) => <p key={p}>{p}</p>)}
                    </div>
                  </div>
                  {/* Phone and tablet: two small photos, then the wide and the last one large. Desktop: one row of equal height. */}
                  <div className="grid max-w-xl grid-cols-2 gap-x-4 gap-y-6 lg:flex lg:max-w-none lg:gap-5">
                    {b.photos.map((p) => (
                      <figure key={p.src} className={`flex flex-col gap-2.5 last:col-span-2 lg:min-w-0 lg:basis-0 ${p.wide ? "col-span-2 lg:grow-[4]" : "lg:grow-[3]"}`}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={p.src} alt={p.alt} width={p.wide ? 747 : 560} height={560} loading="lazy" className={`w-full rounded-[22px] object-cover ${p.wide ? "aspect-[4/3]" : "aspect-square"}`} />
                        <figcaption className="text-sm text-muted">{p.caption}</figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              </section>
            );
          case "list":
            return (
              <section key={i} id={b.id} className="flex scroll-mt-24 flex-col gap-5">
                <Heading>{b.heading}</Heading>
                <Intro locale={locale}>{b.intro}</Intro>
                <ul className="grid max-w-4xl gap-3.5">
                  {b.items.map((item) => (
                    <li key={item} className="flex gap-3 text-[17px] leading-relaxed"><Tick /><span><RichText text={item} locale={locale} /></span></li>
                  ))}
                </ul>
              </section>
            );
          case "cards":
            return (
              <section key={i} className="flex flex-col gap-6">
                <Heading>{b.heading}</Heading>
                <Intro locale={locale}>{b.intro}</Intro>
                <div className={`grid gap-4 sm:grid-cols-2 ${b.columns === 3 ? "lg:grid-cols-3" : ""}`}>
                  {b.items.map((c) => (
                    <div key={c.title} className={`flex flex-col gap-2.5 rounded-[22px] border border-line p-6 ${c.tag ? tagBg[c.tag] : "bg-white"}`}>
                      <h3 className="h-card flex items-center gap-2.5 text-xl">
                        {c.tag ? <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${tagDot[c.tag]}`} /> : null}
                        {c.title}
                      </h3>
                      <p className="text-[15px] leading-relaxed text-muted"><RichText text={c.text} locale={locale} /></p>
                    </div>
                  ))}
                </div>
              </section>
            );
          case "steps":
            return (
              <section key={i} className="flex flex-col gap-6">
                <Heading>{b.heading}</Heading>
                <Intro locale={locale}>{b.intro}</Intro>
                <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {b.items.map((s, n) => (
                    <li key={s.title} className="flex flex-col gap-3 rounded-[22px] border border-line bg-white p-6">
                      <span className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-graphite font-display text-xl font-extrabold text-mint" aria-hidden="true">{n + 1}</span>
                      <h3 className="h-card text-xl">{s.title}</h3>
                      <p className="text-[15px] leading-relaxed text-muted">{s.text}</p>
                    </li>
                  ))}
                </ol>
              </section>
            );
          case "screens":
            return (
              <section key={i} className="flex flex-col gap-8 rounded-[30px] bg-mint-tint px-5 py-10 sm:px-10">
                <div className="flex flex-col gap-3">
                  <Heading>{b.heading}</Heading>
                  <Intro locale={locale}>{b.intro}</Intro>
                </div>
                <div className={`grid justify-items-center gap-10 ${b.items.length > 1 ? "sm:grid-cols-2 lg:grid-cols-3" : ""}`}>
                  {b.items.map((s) => (
                    <Screen key={s.screen} locale={locale} screen={s.screen} caption={s.caption || dict.screens[s.screen]} />
                  ))}
                </div>
                <p className="text-center text-[13px] text-muted">{dict.common.screensNote}</p>
              </section>
            );
          case "table":
            if (b.priceList) return <PriceList key={i} block={b} locale={locale} />;
            return (
              <section key={i} id={b.id} className="flex scroll-mt-24 flex-col gap-5">
                <Heading>{b.heading}</Heading>
                <Intro locale={locale}>{b.intro}</Intro>
                <div className="overflow-x-auto rounded-[22px] border border-line bg-white">
                  <table className="w-full min-w-[560px] border-collapse text-left text-[15px]">
                    <thead>
                      <tr className="border-b border-line bg-fog/60">
                        {b.head.map((h) => <th key={h} scope="col" className="px-5 py-3.5 font-semibold">{h}</th>)}
                      </tr>
                    </thead>
                    <tbody>
                      {b.rows.map((r) => (
                        <tr key={r.join("|")} className="border-b border-line last:border-0">
                          {r.map((c, ci) => (ci === 0 ? <th key={ci} scope="row" className="px-5 py-3.5 font-semibold">{c}</th> : <td key={ci} className="px-5 py-3.5 text-muted">{c}</td>))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {b.note ? <p className="max-w-3xl text-sm leading-relaxed text-muted"><RichText text={b.note} locale={locale} /></p> : null}
              </section>
            );
          case "faq":
            return (
              <section key={i} id={b.id} className="flex scroll-mt-24 flex-col gap-6">
                <Heading>{b.heading}</Heading>
                {/* Without a block heading the questions are the page's second level (no H1 → H3 jump). */}
                <Faq items={b.items} locale={locale} headingLevel={b.heading ? 3 : 2} />
              </section>
            );
          case "callout":
            return (
              <aside key={i} className={`flex flex-col gap-3 rounded-[30px] p-8 sm:p-10 ${b.tone === "dark" ? "on-dark bg-graphite text-fog" : "bg-mint"}`}>
                <p className="font-display text-[28px] font-extrabold leading-tight tracking-[-0.02em] sm:text-[34px]">{b.title}</p>
                <p className={`max-w-2xl text-[17px] leading-relaxed ${b.tone === "dark" ? "text-muted-dark" : ""}`}>{b.text}</p>
              </aside>
            );
          case "pricing":
            // The plans are first on /pricing, right under the H1: plan names are H2 there.
            // The website products sit right under the plans (M6-S11): what can be bought today, on the web.
            return (
              <div key={i} className="flex flex-col gap-14">
                <Pricing locale={locale} dict={dict} headingLevel={i === 0 ? 2 : 3} />
                <ShopStrip locale={locale} headingLevel={i === 0 ? 2 : 3} placement="pricing" />
              </div>
            );
          case "contact":
            return <ContactCards key={i} dict={dict} />;
          case "partnerStats":
            return <PartnerStatsBlock key={i} lang={locale} />;
          case "partnerForm":
            return (
              <section key={i} id="povprasevanje" className="flex scroll-mt-24 flex-col gap-5">
                <Heading>{partnerCopy[locale].form.heading}</Heading>
                <Intro locale={locale}>{partnerCopy[locale].form.intro}</Intro>
                <PartnerInquiryForm lang={locale} privacyHref={pathFor(locale, "privacy")} />
              </section>
            );
          case "company":
            return (
              <section key={i} id={b.id} className="flex scroll-mt-24 flex-col gap-5">
                <Heading>{b.heading}</Heading>
                <Intro locale={locale}>{b.intro}</Intro>
                <CompanyDetails locale={locale} />
              </section>
            );
          case "animalsHub":
            return <AnimalsHub key={i} locale={locale} />;
          case "careHub":
            return <CareHub key={i} locale={locale} />;
          case "coloringHub":
            return <ColoringHub key={i} locale={locale} />;
          case "kidsHub":
            return <KidsHub key={i} locale={locale} />;
          case "gallery":
            return (
              <section key={i} id={b.id} className="flex scroll-mt-24 flex-col gap-6">
                <Heading>{b.heading}</Heading>
                <Intro locale={locale}>{b.intro}</Intro>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {b.items.map((m) => (
                    <figure key={m.src} className="flex flex-col gap-2.5">
                      <div className={`overflow-hidden rounded-[22px] border border-line ${mediaBg[m.bg ?? "fog"]}`}>
                        {m.video ? (
                          <video controls preload="none" playsInline poster={m.src} className="aspect-[9/16] w-full object-cover" aria-label={m.alt}>
                            <source src={m.video} type="video/mp4" />
                          </video>
                        ) : (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={m.src} alt={m.alt} loading="lazy" decoding="async" className="aspect-square w-full object-contain" />
                        )}
                      </div>
                      {m.caption ? <figcaption className="text-[14px] leading-snug text-muted">{m.caption}</figcaption> : null}
                    </figure>
                  ))}
                </div>
              </section>
            );
          case "pair":
            return (
              <section key={i} id={b.id} className="flex scroll-mt-24 flex-col gap-6">
                <Heading>{b.heading}</Heading>
                <Intro locale={locale}>{b.intro}</Intro>
                <div className="grid gap-4 md:grid-cols-2">
                  {b.items.map((p) => (
                    <div key={p.src} className={`flex flex-col overflow-hidden rounded-[30px] border border-line ${p.tone === "mint" ? "bg-mint-tint" : "bg-white"}`}>
                      <div className="relative">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={p.src} alt={p.alt} loading="lazy" decoding="async" className="aspect-[4/3] w-full bg-fog object-cover" />
                        {p.label ? (
                          <span className="absolute left-4 top-4 rounded-full bg-graphite px-3 py-1 text-[12px] font-semibold text-fog">{p.label}</span>
                        ) : null}
                      </div>
                      <div className="flex flex-col gap-2.5 p-6 sm:p-8">
                        <h3 className="h-card text-2xl">{p.title}</h3>
                        <p className="text-[16px] leading-relaxed text-[#2a312d]"><RichText text={p.text} locale={locale} /></p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );
          case "downloads":
            return (
              <section key={i} id={b.id} className="flex scroll-mt-24 flex-col gap-6">
                <Heading>{b.heading}</Heading>
                <Intro locale={locale}>{b.intro}</Intro>
                {b.all ? (
                  <a href={b.all.href} download className="btn btn-primary w-fit">
                    {b.all.label} <span className="font-normal opacity-75">· {b.all.meta}</span>
                  </a>
                ) : null}
                <ul className="grid max-w-4xl gap-3 sm:grid-cols-2">
                  {b.items.map((d) => (
                    <li key={d.href}>
                      <a href={d.href} download className="flex items-center justify-between gap-4 rounded-[18px] border border-line bg-white px-5 py-4 hover:border-graphite">
                        <span className="font-semibold">{d.label}</span>
                        <span className="shrink-0 text-[13px] text-muted">{d.meta}</span>
                      </a>
                    </li>
                  ))}
                </ul>
                {b.rules?.length ? (
                  <div className="flex max-w-4xl flex-col gap-4 pt-4">
                    {b.rulesHeading ? <h3 className="h-card text-xl">{b.rulesHeading}</h3> : null}
                    <ul className="grid gap-3.5">
                      {b.rules.map((r) => (
                        <li key={r} className="flex gap-3 text-[17px] leading-relaxed"><Tick /><span><RichText text={r} locale={locale} /></span></li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </section>
            );
          case "cookies":
            return (
              <section key={i} className="prose-legal max-w-3xl" aria-labelledby="cookies">
                <h2 id="cookies">{b.heading}</h2>
                {b.paragraphs.map((p) => <p key={p}>{fillPlaceholders(p, locale)}</p>)}
                <p>
                  <a href="#" data-kockica-preferences className="btn btn-secondary mt-2">
                    {b.settings}
                  </a>
                </p>
                {/* Kockica fills this element with the cookie table (what it detects + its own consent cookie). */}
                <KockicaCookieTable className="cookie-table mt-6" />
                <noscript>
                  <p>{fillPlaceholders(b.fallback, locale)}</p>
                </noscript>
              </section>
            );
          case "legal":
            return (
              <div key={i} className="prose-legal max-w-3xl">
                {b.sections.map((s) => (
                  <section key={s.heading}>
                    <h2>{s.heading}</h2>
                    {s.paragraphs?.map((p) => <p key={p}><RichText text={fillPlaceholders(p, locale)} locale={locale} /></p>)}
                    {s.items ? (
                      <ul>{s.items.map((it) => <li key={it}><RichText text={fillPlaceholders(it, locale)} locale={locale} /></li>)}</ul>
                    ) : null}
                  </section>
                ))}
              </div>
            );
        }
      })}
    </div>
  );
}
