import type { PageKey } from "@/i18n/config";

export type ScreenKey =
  | "pin"
  | "contract"
  | "hud"
  | "picker"
  | "parent"
  | "report"
  | "assistant"
  | "certificate";

export type Block =
  | { type: "prose"; id?: string; heading?: string; paragraphs: string[] }
  /** Founder letter (David 2026-12-09): photo, a short personal story, signature. */
  | { type: "letter"; id?: string; heading: string; paragraphs: string[]; signature: string; role: string; photo: { src: string; alt: string } }
  /** In memory of Toja, the founder's dog (David 2026-12-26): photos from puppy to old age (square; `wide` = 4:3) and a few quiet words. */
  | { type: "memorial"; id?: string; heading: string; paragraphs: string[]; photos: { src: string; alt: string; caption: string; wide?: boolean }[] }
  | { type: "list"; id?: string; heading?: string; intro?: string; items: string[] }
  | {
      type: "cards";
      id?: string;
      heading?: string;
      intro?: string;
      columns?: 2 | 3;
      items: { title: string; text: string; tag?: string }[];
    }
  | { type: "steps"; id?: string; heading?: string; intro?: string; items: { title: string; text: string }[] }
  | {
      type: "screens";
      id?: string;
      heading?: string;
      intro?: string;
      items: { screen: ScreenKey; caption: string }[];
    }
  /**
   * `priceList`: the last column is a price. On phones each row becomes a card, so the price is visible without
   * scrolling sideways; "price · label" in the last column shows the label as a badge (e.g. "coming later").
   */
  | { type: "table"; id?: string; heading?: string; intro?: string; head: string[]; rows: string[][]; note?: string; priceList?: true }
  | { type: "faq"; id?: string; heading?: string; items: { q: string; a: string }[] }
  | { type: "callout"; title: string; text: string; tone?: "mint" | "dark" }
  | { type: "pricing" }
  /** Cookie table rendered by the Kockica consent banner from what it detects on the page. */
  | { type: "cookies"; heading: string; paragraphs: string[]; settings: string; fallback: string }
  | { type: "contact" }
  /** Partner page (M6-S03): measured numbers with a date, and the inquiry form (all 15 languages, M6-S08). */
  | { type: "partnerStats" }
  | { type: "partnerForm" }
  /** The operator's legal identity (src/lib/site.ts company). */
  | { type: "company"; id?: string; heading?: string; intro?: string }
  /** Animal register hub: species from src/content/registry/registry.json (M5-R11). */
  | { type: "animalsHub" }
  | { type: "careHub" }
  | { type: "coloringHub" }
  | { type: "kidsHub" }
  /**
   * Pictures in a grid (files under public/). With `video` the tile is a video player and `src`
   * is its poster; videos never autoplay (accessibility: less motion).
   */
  | { type: "gallery"; id?: string; heading?: string; intro?: string; items: MediaItem[] }
  /** Two pictures side by side, each with a title and text (e.g. the mascot vs. the pet in the app). */
  | {
      type: "pair";
      id?: string;
      heading?: string;
      intro?: string;
      items: [PairItem, PairItem];
    }
  /** Files to download (a media kit) and the rules for using them. */
  | {
      type: "downloads";
      id?: string;
      heading?: string;
      intro?: string;
      /** One archive with every file. */
      all?: { href: string; label: string; meta: string };
      items: { href: string; label: string; meta: string }[];
      rulesHeading?: string;
      rules?: string[];
    }
  | {
      type: "legal";
      sections: { heading: string; paragraphs?: string[]; items?: string[] }[];
    };

export type MediaItem = { src: string; alt: string; caption?: string; video?: string; bg?: "fog" | "mint" | "graphite" };

export type PairItem = { src: string; alt: string; title: string; text: string; label?: string; tone?: "mint" | "fog" };

/** A large picture beside the page title (e.g. the mascot on /meet-curio). */
export type PageHero = { src: string; alt: string; width: number; height: number };

export type PageContent = {
  meta: { title: string; description: string };
  /** Short label for menus; defaults to the eyebrow. */
  navLabel?: string;
  eyebrow: string;
  title: string;
  lead: string;
  /** Shown as a badge: the page describes features that are planned, not built yet. */
  planned?: boolean;
  hero?: PageHero;
  blocks: Block[];
};

export type Dictionary = {
  meta: { siteTitle: string; siteDescription: string; slogan: string; keywords: string[] };
  nav: { home: string; menu: string; close: string; skip: string };
  lang: { label: string; switchTo: string };
  cta: {
    primary: string;
    secondary: string;
    earlyAccess: string;
    earlyAccessSubject: string;
    ios: string;
    android: string;
    comingSoon: string;
    readMore: string;
    contactUs: string;
  };
  common: {
    planned: string;
    plannedNote: string;
    lastUpdated: string;
    breadcrumbHome: string;
    screensNote: string;
    perPet: string;
    free: string;
    /** Shown after "Free" on the free-week pricing card (M6-T05), e.g. "for 7 days". */
    trialPeriod: string;
    notFoundTitle: string;
    notFoundText: string;
    notFoundCta: string;
  };
  footer: {
    tagline: string;
    /**
     * Link columns. `titlePage`: the heading links to that page (e.g. the kids hub); `shop`: the heading links to
     * the shop page and the column lists the shop products (gift voucher, promise kit) above its links.
     */
    groups: { title: string; links: PageKey[]; titlePage?: PageKey; shop?: true }[];
    rights: string;
    dataEu: string;
    company: string;
    cookieSettings: string;
    /** Accessibility badge in the footer, links to the accessibility page. */
    a11yBadge: { title: string; text: string };
  };
  screens: Record<ScreenKey, string>;
  pricingPlans: {
    free: { name: string; text: string; features: string[]; cta: string };
    challenge: { name: string; badge: string; text: string; features: string[]; cta: string; unit: string };
    note: string;
  };
  earlyAccess: {
    title: string;
    text: string;
    label: string;
    placeholder: string;
    button: string;
    sending: string;
    successTitle: string;
    successText: string;
    invalid: string;
    error: string;
    consent: string;
    privacyLink: string;
    /** Shown when a breed is chosen (?breed=<id>), e.g. "Early access for the breed: French Bulldog". `{mid}` = the breed name in running text (lib/breedName.ts); the name is never declined. */
    forBreed: string;
  };
  /** Bar + pop-up asking for early access on every page (components/AppPrompt.tsx, docs/APP_SIGNUP_PROMPT.md). Parents are addressed formally. */
  appPrompt: {
    /** Parent wording: every page without its own. */
    default: { title: string; text: string };
    /** Breed pages; the breed's name is shown above the title in its dictionary form, so the title never declines it. */
    breed: { title: string; text: string };
    /** Care knowledge and food pages: their visitors already have a pet (Search Console 2026-12-17), so it speaks to owners with children; the title is also the bar's line there. */
    care: { title: string; text: string };
    /** Submit button of the pop-up's e-mail form. */
    button: string;
    /** The bar's one line: the parent trigger, same sentence as `default.title` (David 2026-11-27); care pages show `care.title` instead. */
    barText: string;
    /** »Click here« — opens the pop-up (David 2026-11-27). */
    barButton: string;
    /** Accessible name of the bar. */
    barLabel: string;
    close: string;
    /** Alt text of the app screenshot in the pop-up. */
    screenAlt: string;
  };
  contactCards: { title: string; text: string; email: "hello" | "privacy" | "partners" | "investors" }[];
  home: {
    meta: { title: string; description: string };
    hero: { eyebrow: string; title: string; lead: string; trust: string[] };
    phone: { petName: string; petAge: string; live: string; video: string; actions: [string, string, string, string] };
    parentCard: { child: string; status: string; scoreLabel: string; progress: string };
    notification: { app: string; text: string };
    /** Promo video under the hero (click to play, never autoplays). `note` = honest status line. */
    promoVideo: { eyebrow: string; title: string; text: string; alt: string; note: string };
    promise: { quote: string; highlight: string; text: string };
    how: { eyebrow: string; title: string; steps: { title: string; text: string }[]; link: string };
    realism: { title: string; text: string; items: { title: string; text: string }[] };
    parents: {
      eyebrow: string;
      title: string;
      text: string;
      points: { strong: string; text: string }[];
      link: string;
    };
    /** Adults who want a specific breed and test it on themselves first (David, 2026-10-09). */
    adults: {
      eyebrow: string;
      title: string;
      text: string;
      points: { strong: string; text: string }[];
      /** How an adult starts on their own: parent account → add yourself → code. */
      how: string;
      /** Honest note on which breeds are available today. */
      note: string;
      link: string;
    };
    after: {
      eyebrow: string;
      title: string;
      text: string;
      features: { title: string; text: string }[];
      link: string;
      planned: string;
    };
    /** `link` is a content ref (page:…, species:…, breed:…; see src/lib/links.ts). */
    species: { title: string; text: string; chips: { label: string; active?: boolean; link?: string }[] };
    pricing: { eyebrow: string; title: string };
    faq: { title: string; link: string };
    final: { title: string; text: string };
  };
  pages: Record<PageKey, PageContent>;
};
