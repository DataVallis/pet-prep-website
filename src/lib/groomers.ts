// Groomer listings on breed pages (M6-G01): which towns to offer and which salons to show.
// Rules: GROOMER_LISTINGS_SPEC.md §5 and §7 (pet-prep repo). Pure functions — no I/O, no tracking.

/** What a breed needs from a groomer (`professional_grooming.kind` in the breed registry). */
export type GroomingKind = "clip" | "hand_strip" | "clip_or_strip" | "deshed" | "groom";
export type GroomerService = "clip" | "hand_strip" | "bath" | "deshed";

export type Groomer = {
  /** Stable id (kebab case), never shown. */
  id: string;
  name: string;
  /** Town on the button: the salon's own town, or the larger town it joins (spec §6). */
  town: string;
  services: GroomerService[];
  /** "featured" = the paid first slot with the label (spec §8), at most 2 per town. */
  plan: "listing" | "featured";
  phone?: string;
  url?: string;
  /** Breed ids the salon does not take (it takes every breed whose need it serves otherwise). */
  excludes?: string[];
  /** ISO dates; shown from `from` until `until` (inclusive). */
  from: string;
  until?: string;
};

/**
 * Pilot salons are all in Slovenia (spec §2), so their town buttons appear only on the Slovenian and
 * English pages; every other language shows the coat advice and the "join" link only.
 */
export const SALON_LOCALES = ["sl", "en"] as const;
export const salonLocale = (locale: string) => (SALON_LOCALES as readonly string[]).includes(locale);

/** At most this many featured salons per town (spec §7); later ones count as plain listings. */
export const FEATURED_PER_TOWN = 2;
/** Salons shown at once before "All in <town>". */
export const SHOWN = 3;

const SERVES: Record<GroomingKind, GroomerService[]> = {
  clip: ["clip"],
  hand_strip: ["hand_strip"],
  clip_or_strip: ["clip", "hand_strip"],
  deshed: ["deshed"],
  groom: ["clip", "hand_strip", "bath", "deshed"],
};

/** Salons that are live on `today` and serve this breed. */
export function groomersFor(list: Groomer[], breedId: string, kinds: GroomingKind[], today: string): Groomer[] {
  const wanted = new Set(kinds.flatMap((k) => SERVES[k]));
  return list.filter(
    (g) => g.from <= today && (!g.until || today <= g.until) && !g.excludes?.includes(breedId) && g.services.some((s) => wanted.has(s)),
  );
}

/** Town buttons: only towns with at least one salon, most salons first, then by name. */
export function townsOf(list: Groomer[], locale = "sl"): { town: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const g of list) counts.set(g.town, (counts.get(g.town) ?? 0) + 1);
  return [...counts].map(([town, count]) => ({ town, count })).sort((a, b) => b.count - a.count || a.town.localeCompare(b.town, locale));
}

function shuffle<T>(xs: T[], rnd: () => number): T[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * One view of a town (spec §7): slot 1 = a random featured salon (only the first FEATURED_PER_TOWN
 * by start date count), slots 2–3 = random among all the others; `all` = every salon by name.
 */
export function pickForTown(list: Groomer[], town: string, rnd: () => number = Math.random, locale = "sl") {
  const inTown = list.filter((g) => g.town === town);
  const featured = inTown
    .filter((g) => g.plan === "featured")
    .sort((a, b) => a.from.localeCompare(b.from) || a.id.localeCompare(b.id))
    .slice(0, FEATURED_PER_TOWN);
  const first = featured.length ? featured[Math.floor(rnd() * featured.length)] : null;
  const rest = shuffle(inTown.filter((g) => g !== first), rnd).slice(0, first ? SHOWN - 1 : SHOWN);
  return {
    shown: [...(first ? [{ groomer: first, featured: true }] : []), ...rest.map((g) => ({ groomer: g, featured: false }))],
    all: [...inTown].sort((a, b) => a.name.localeCompare(b.name, locale)),
  };
}
