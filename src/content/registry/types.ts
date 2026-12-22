/**
 * All words of the animal & breed register in one language. Layout code is generic: it renders
 * whatever species, fact groups, fields, facets and game rules the registry contains and looks
 * up their words here. A registry value without words here fails the build (see validate()).
 */
import type { ChecklistLevel, PortraitKind } from "@/content/registry/registry";

export type Fmt = {
  /** 1234.5 → "1,234.5" / "1.234,5". */
  num: (n: number, digits?: number) => string;
};

export type RegistryCopy = {
  /** "Common owner mistakes" on a breed page (ownerMistakes in src/lib/registry/views.ts). */
  mistakes: {
    title: (breed: string) => string;
    intro: string;
    exercise: string;
    exerciseText: (amount: string) => string;
    coat: string;
    coatText: (brushing: string, shedding: string | null) => string;
    weight: string;
    heat: string;
    growth: string;
    growthText: (growthEnd: string) => string;
    mind: string;
    health: string;
    practise: string;
  };
  hub: {
    title: string;
    intro: string;
    breedCount: (n: number) => string;
    open: string;
    openA11y: (speciesMany: string) => string;
    freePlan: (name: string, activity: string) => string;
    otherSpecies: string;
    methodTitle: string;
    method: string[];
  };
  speciesStatus: Record<"available" | "coming_soon" | "info_only", string>;
  availability: Record<"in_app" | "coming_soon" | "info_only", { label: string; text: string }>;
  catalogue: {
    eyebrow: string;
    title: (many: string) => string;
    lead: (many: string, count: number) => string;
    metaTitle: (many: string) => string;
    metaDescription: (many: string) => string;
    searchLabel: string;
    searchPlaceholder: string;
    filtersTitle: string;
    any: string;
    availabilityLabel: string;
    sortLabel: string;
    sort: { recommended: string; az: string; size: string };
    clear: string;
    /** Template with {n}; the noun agrees with the total. */
    results: (total: number) => string;
    none: string;
    loading: string;
    /** Templates with {n}, {total}, {name}, {max}. */
    page: string;
    prev: string;
    next: string;
    compareAdd: string;
    compareBar: string;
    compareGo: string;
    compareMax: string;
    azTitle: string;
    azIntro: string;
    freePlanTitle: string;
    /** "How to choose" text under the catalogue; may contain [label](ref) links. */
    guideTitle: string;
    guide: (many: string) => string[];
  };
  compare: {
    title: (many: string) => string;
    metaTitle: (many: string) => string;
    intro: string;
    pick: string;
    back: string;
    /** Template with {name}. */
    remove: string;
    note: string;
    availabilityRow: string;
    activityRow: string;
  };
  /** Filters; `line` words the value in a catalogue row ("more than 2 hours a day"). */
  facets: Record<string, { label: string; values: Record<string, string>; line?: (value: string) => string }>;
  /** Group headings on a breed page (exercise, grooming, litter, play …). */
  groups: Record<string, string>;
  /** Label before a fact value ("Adult weight"). */
  fields: Record<string, string>;
  /** Stage / age contexts of meals and life stages ("8–12 weeks", "Kitten"). */
  contexts: Record<string, string>;
  /** Words for category values, per field. */
  categories: Record<string, Record<string, string>>;
  statements: Record<string, (value: unknown, f: Fmt) => string>;
  /** Wraps a formatted value: median 13.1 years, more than 2 hours a day … */
  qualifiers: Record<string, (text: string) => string>;
  /** Value + unit; `n` is the number the noun agrees with. */
  units: Record<string, (text: string, n: number, f: Fmt) => string>;
  males: string;
  females: string;
  or: string;
  notes: Record<string, string>;
  stageLabels: Record<string, Record<"puppy" | "young" | "adult" | "senior", string>>;
  activity: {
    steps: (n: string, raw: number) => string;
    steps_range: (from: string, to: string) => string;
    steps_growing: (perMonth: string, first: string, cap: string, capMonth: number) => string;
    play_sessions: (n: number) => string;
  };
  rules: Record<string, (p: Record<string, number>, f: Fmt) => string>;
  /** Breeder checklist (M5-R11-06): general items per species and the parents' health tests, per key. */
  checklist: { items: Record<string, string>; tests: Record<string, string> };
  health: Record<string, string>;
  page: {
    /** "Coat care" section on breeds that need a groomer (groomer listings, M6-G01). */
    coatCare: {
      title: string;
      intro: string;
      pro: string;
      home: string;
      salons: string;
      allIn: (town: string, n: number) => string;
      otherTown: string;
      featured: string;
      /** Ad label required on every listing (»Partner · oglasno sporočilo«). */
      label: string;
      join: string;
      call: string;
      website: string;
    };
    eyebrow: string;
    /**
     * Search-intent title per species ("Labrador Retriever: temperament, weight, lifespan & who it suits"). Dogs and cats
     * name what people search for with a breed (Search Console 2026-12-22, M6-S16); no "| PetPrep", Google shows the site name.
     */
    metaTitle: (name: string, speciesOne: string, speciesId: string, hasIntro: boolean) => string;
    metaDescription: (name: string, speciesOne: string) => string;
    /** Search snippet built from the breed's own sourced facts ("teža odrasle živali: …; življenjska doba: …"). */
    metaFacts: (name: string, facts: string[]) => string;
    /** Short labels in the search snippet, per fact field. */
    metaLabels: Record<string, string>;
    suitabilityTitle: string;
    suitabilityNote: string;
    suitabilityNone: string;
    needsTitle: string;
    needsIntro: (speciesId: string) => string;
    general: (speciesMany: string) => string;
    noData: string;
    simTitle: string;
    simBadge: string;
    simIntro: string;
    simInfoOnly: string;
    simTable: { stage: string; starts: string; meals: string; activity: Record<string, string> };
    arrives: (months: number) => string;
    fromMonth: (months: number, years: string | null) => string;
    meals: (steps: { from: number | null; meals: number }[]) => string;
    simDecisions: string;
    healthTitle: string;
    healthNote: string;
    healthNone: string;
    checklistTitle: string;
    checklistIntro: (speciesId: string) => string;
    /** National rules shown in this language (e.g. sl → Slovenia); null = none, show `checklistLocalNote` instead. */
    checklistCountry: { code: string | null; title: string };
    checklistLocalNote: string;
    checklistGeneralTitle: string;
    checklistTestsTitle: string;
    checklistLevels: (speciesId: string) => Record<ChecklistLevel, string>;
    checklistUkNote: (speciesId: string) => string;
    checklistStatus: Record<"none_recommended" | "not_found" | "not_checked", string>;
    sourcesTitle: string;
    sourcesIntro: string;
    /** Collapsed source list (David 2026-11-03): button that shows the rest, and the one that hides it again. */
    sourcesAll: string;
    sourcesFewer: string;
    sourceLabel: (id: string, publisher: string) => string;
    disclaimer: string;
    backTo: (many: string) => string;
    compareWith: string;
    /** "Similar breeds" block above the back links: heading and one line under it. */
    related: { title: string; intro: (many: string) => string };
    /** "Updated" / "Posodobljeno" before the date of the last content change. */
    updated: string;
    glanceTitle: string;
    glanceNote: string;
    /** per portrait kind: "ai_photo" (current) or "ai_illustration" (older exports) */
    portraitAlt: Record<PortraitKind, (name: string) => string>;
    portraitCaption: Record<PortraitKind, string>;
    /** Coat colour selector under the portrait (M5-R11-08): group legend and the alt text per colour. */
    portraitColours: { legend: string; alt: Record<PortraitKind, (name: string, colour: string) => string> };
    /** Share button + popover on a breed page. */
    share: {
      button: string;
      title: string;
      copy: string;
      copied: string;
      linkLabel: string;
      more: string;
      /** Prefilled text for X / WhatsApp / Telegram / e-mail. */
      text: (name: string) => string;
      emailSubject: (name: string) => string;
      /** aria-label of a network button: "Share on Facebook". */
      on: (network: string) => string;
    };
    /** Share image (og) of a breed page: line under the name and the AI label on the photo. */
    og: { lead: string; photoLabel: string };
    /** Generated questions and answers (only from sourced facts). */
    qa: {
      title: string;
      intro: string;
      questions: Record<"exercise" | "lifespan" | "size" | "grooming" | "suits", (name: string) => string>;
      leads: Record<"exercise" | "lifespan" | "size" | "grooming" | "suits", (name: string) => string>;
      considerLead: string;
      /** Added when sources give different values for the same thing. */
      differ: string;
      /** Separator between sourced values in one answer. */
      join: string;
    };
  };
  /** Optional hand-written intro per breed id; `sources` must be in the breed's sources. */
  intros: Record<string, { aka?: string; text: string[]; sources: string[] }>;
};
