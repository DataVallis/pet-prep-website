const country = { en: "Slovenia", sl: "Slovenija", de: "Slowenien", fr: "Slovénie", es: "Eslovenia", it: "Slovenia", pt: "Eslovénia", nl: "Slovenië", pl: "Słowenia", cs: "Slovinsko", hr: "Slovenija", sv: "Slovenien", da: "Slovenien", fi: "Slovenia", nb: "Slovenia" };

/** A business named in legal texts (operator or store distributor). */
export type LegalEntity = {
  legalName: string;
  fullName?: string;
  founder: string;
  street: string;
  postalCode: string;
  city: string;
  country: typeof country;
  countryCode: string;
  /** EU VAT ID; empty when the business is not registered for VAT. */
  vatId: string;
  taxNumber: string;
  vatRegistered: boolean;
  registrationNumber: string;
  url: string;
};

/**
 * Site-wide settings. Values marked TODO must be confirmed by David before launch.
 */
export const site = {
  name: "PetPrep",
  /** Canonical origin, no trailing slash. Override with NEXT_PUBLIC_SITE_URL. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://petprep.si").replace(/\/$/, ""),
  /**
   * Legal operator of the service: PetPrep d.o.o. (registered 2 Dec 2026, Srg 2026/40708; David 2026-12-03).
   * Shown only where the law requires naming the operator (privacy policy, terms, about-page imprint, footer identity
   * line, accessibility, cookie banner controller, llms.txt); never used as a meta author/publisher or JSON-LD name.
   */
  company: {
    /** Short registered name (skrajšana firma, AJPES). */
    legalName: "PetPrep d.o.o.",
    /** Full registered name (firma). */
    fullName: "PetPrep, razvoj in izdajanje programske opreme, izobraževanje ter druge storitve d.o.o.",
    founder: "David Tacer",
    street: "Cesta k Tamu 12",
    postalCode: "2000",
    city: "Maribor",
    country,
    countryCode: "SI",
    /** Not registered for VAT: no VAT ID, only the tax number is shown. */
    vatId: "",
    /** Davčna številka (tax number). */
    taxNumber: "72832231",
    vatRegistered: false,
    /** Matična številka (business registration number). */
    registrationNumber: "7645902000",
    url: "https://petprep.si",
  } as LegalEntity,
  /**
   * Sells the app in App Store and Google Play on behalf of PetPrep d.o.o. until the store accounts move to the
   * d.o.o. (David 2026-12-03: Google Play already on the s.p., App Store transfer pending). Named in the terms only.
   */
  storeDistributor: {
    legalName: "Data Vallis David Tacer s.p.",
    founder: "David Tacer",
    street: "Robindvor 39",
    postalCode: "2370",
    city: "Dravograd",
    country,
    countryCode: "SI",
    vatId: "SI36130800",
    taxNumber: "36130800",
    vatRegistered: true,
    registrationNumber: "6560024000",
    url: "https://www.davidtacer.com",
  } as LegalEntity,
  // TODO(David): create these mailboxes (or change the addresses).
  email: {
    hello: "hello@petprep.si",
    privacy: "privacy@petprep.si",
    partners: "partners@petprep.si",
    /** Partner inquiry form fallback (M6-S03) when the API is unreachable. */
    david: "david@petprep.si",
    investors: "investors@petprep.si",
    /** Contact for questions about the terms of use (David, 2026-10-24). */
    terms: "david@petprep.si",
  },
  /**
   * "prelaunch": the app is not in the stores yet; calls to action ask for early access by email.
   * "live": calls to action link to the stores below.
   */
  launchState: "live" as "prelaunch" | "live",
  stores: {
    ios: "https://apps.apple.com/app/id6818167116",
    android: "https://play.google.com/store/apps/details?id=com.datavallis.petprep",
  },
  social: {
    // Add profile URLs when they exist; they are used in structured data (sameAs).
    links: ["https://www.tiktok.com/@petprep.si", "https://www.instagram.com/petprep.si/", "https://www.youtube.com/@petprep-si", "https://www.linkedin.com/company/petprep/"] as string[],
    tiktok: "https://www.tiktok.com/@petprep.si",
    instagram: "https://www.instagram.com/petprep.si/",
    youtube: "https://www.youtube.com/@petprep-si",
    linkedin: "https://www.linkedin.com/company/petprep/",
    handle: "@petprep.si",
  },
  /** Last change of the privacy policy and terms (shown on those pages only). */
  legalUpdated: "2026-12-24",
  /** Google Analytics 4 (consent banner: Kockica, src/components/Kockica.tsx). Analytics only runs after consent (Consent Mode v2). */
  gaMeasurementId: "G-CGSBN9N46F",
  /** Google Tag Manager container (David 2026-11-05). */
  gtmId: "GTM-5JBNQD93",
  /** Meta Pixel "PetPrep" (David 2026-12-23), only after consent to advertising cookies (src/components/MetaPixel.tsx). */
  metaPixelId: "1829458071499090",
  price: { challenge: 49.99, currency: "EUR", weeks: 12 },
} as const;

/**
 * Absolute URL of a path. The home page is the bare origin (no trailing slash), the same form
 * Next.js prints in the canonical link, so canonical, og:url, sitemap and JSON-LD all match.
 */
export function absoluteUrl(path: string): string {
  if (path === "/" || path === "") return site.url;
  return site.url + (path.startsWith("/") ? path : `/${path}`);
}

/** Store links once the app is live in both stores; null means the site still asks for an e-mail (early access). */
export const liveStores: { ios: string; android: string } | null =
  site.launchState === "live" && site.stores.ios && site.stores.android ? { ios: site.stores.ios, android: site.stores.android } : null;
