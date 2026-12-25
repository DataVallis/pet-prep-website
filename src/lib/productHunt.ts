import type { Locale } from "@/i18n/config";

/**
 * Official »Find us on Product Hunt« badge (launch 25 Dec 2026) with the vote count. Our own server fetches it
 * (src/app/api/ph-badge), so Product Hunt gets no request from the visitor until they click. The artwork belongs to
 * Product Hunt (Product Hunt → Admin → Embed): never redraw or recolour it.
 */
export const productHunt = {
  url: "https://www.producthunt.com/posts/petprep",
  source: "https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1275341&theme=light",
  badge: { src: "/api/ph-badge", fallback: "/badges/product-hunt.svg", width: 250, height: 54 },
};

/** Only a small, plain drawing is passed on: no scripts, event handlers, embedded pages or outside files. */
export function isBadgeSvg(svg: string): boolean {
  return svg.length < 50_000 && /<svg[\s>]/.test(svg) && svg.includes("Product Hunt") && !/<script|<foreignObject|<image|<use|\son\w+\s*=|href\s*=|url\(|@import/i.test(svg);
}

/** Alternative text of the badge; the artwork itself exists in English only. */
export const productHuntLabel: Record<Locale, string> = {
  en: "Find PetPrep on Product Hunt",
  sl: "PetPrep na Product Huntu",
  de: "PetPrep auf Product Hunt",
  fr: "PetPrep sur Product Hunt",
  es: "PetPrep en Product Hunt",
  it: "PetPrep su Product Hunt",
  pt: "PetPrep no Product Hunt",
  nl: "PetPrep op Product Hunt",
  pl: "PetPrep na Product Hunt",
  cs: "PetPrep na Product Hunt",
  hr: "PetPrep na Product Huntu",
  sv: "PetPrep på Product Hunt",
  da: "PetPrep på Product Hunt",
  fi: "PetPrep Product Huntissa",
  nb: "PetPrep på Product Hunt",
};
