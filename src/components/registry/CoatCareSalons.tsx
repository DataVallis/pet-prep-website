"use client";

import { useEffect, useState } from "react";
import { pickForTown, townsOf, type Groomer } from "@/lib/groomers";

export type CoatCareSalonStrings = {
  salons: string;
  otherTown: string;
  featured: string;
  label: string;
  call: string;
  website: string;
  /** "All in Ljubljana (4)" — pre-rendered per town on the server (functions can't cross to the client). */
  allIn: Record<string, string>;
};

const STORE = "petprep.groomerTown";

/**
 * Salons in the "Coat care" section (M6-G01, spec §5–§7): town buttons only for towns that have a
 * salon for this breed, no address field, no location lookup. The chosen town is kept in
 * localStorage on this device only. Renders nothing when no salon serves the breed.
 */
export function CoatCareSalons({ groomers, strings, locale }: { groomers: Groomer[]; strings: CoatCareSalonStrings; locale: string }) {
  const [today, setToday] = useState<string | null>(null);
  const [town, setTown] = useState<string | null>(null);
  const [seed, setSeed] = useState(0);
  const [showAll, setShowAll] = useState(false);

  // Dates and the stored town are read after hydration, so the static HTML stays the same for everyone.
  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- reading the device clock and localStorage once after hydration */
    setToday(new Date().toISOString().slice(0, 10));
    try {
      setTown(localStorage.getItem(STORE));
    } catch {
      // storage blocked: no remembered town
    }
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  const live = today ? groomers.filter((g) => g.from <= today && (!g.until || today <= g.until)) : groomers;
  const towns = townsOf(live, locale);
  if (!towns.length) return null;
  const current = town && towns.some((t) => t.town === town) ? town : null;

  const choose = (t: string | null) => {
    setTown(t);
    setShowAll(false);
    setSeed((s) => s + 1);
    try {
      if (t) localStorage.setItem(STORE, t);
      else localStorage.removeItem(STORE);
    } catch {
      // storage blocked: the choice lasts for this page only
    }
  };

  return (
    <div className="flex flex-col gap-3 border-t border-line pt-4">
      <p className="text-[15px] font-semibold">{strings.salons}</p>
      {current ? (
        <Town key={`${current}-${seed}`} list={live} town={current} strings={strings} locale={locale} showAll={showAll} onAll={() => setShowAll(true)} onOther={() => choose(null)} />
      ) : (
        <div className="flex flex-wrap gap-2">
          {towns.map((t) => (
            <button key={t.town} type="button" onClick={() => choose(t.town)} className="min-h-11 rounded-full border border-line bg-white px-4 text-[15px] font-medium hover:border-graphite">
              {t.town} ({t.count})
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Town({ list, town, strings, locale, showAll, onAll, onOther }: { list: Groomer[]; town: string; strings: CoatCareSalonStrings; locale: string; showAll: boolean; onAll: () => void; onOther: () => void }) {
  // One random pick per mount (spec §7: every view is a new draw).
  const [view] = useState(() => pickForTown(list, town, Math.random, locale));
  const rows = showAll ? view.all.map((groomer) => ({ groomer, featured: false })) : view.shown;
  return (
    <div className="flex flex-col gap-3">
      <ul className="flex flex-col gap-2">
        {rows.map(({ groomer: g, featured }) => (
          <li key={g.id} className="flex flex-col gap-1 rounded-2xl border border-line bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col">
              <span className="text-xs text-muted">
                {strings.label}
                {featured ? ` · ${strings.featured}` : ""}
              </span>
              <span className="text-[16px] font-semibold">{g.name}</span>
              <span className="text-sm text-muted">{g.town}</span>
            </div>
            <div className="flex gap-3 text-[15px] font-medium">
              {g.phone ? (
                <a href={`tel:${g.phone.replace(/\s+/g, "")}`} className="underline underline-offset-4">
                  {strings.call}
                </a>
              ) : null}
              {g.url ? (
                <a href={g.url} rel="sponsored noopener" target="_blank" className="underline underline-offset-4">
                  {strings.website}
                </a>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-4 text-sm">
        {!showAll && view.all.length > view.shown.length ? (
          <button type="button" onClick={onAll} className="font-medium underline underline-offset-4">
            {strings.allIn[town]}
          </button>
        ) : null}
        <button type="button" onClick={onOther} className="text-muted underline underline-offset-4">
          {strings.otherTown}
        </button>
      </div>
    </div>
  );
}
