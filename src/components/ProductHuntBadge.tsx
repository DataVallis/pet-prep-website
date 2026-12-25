"use client";

import type { Locale } from "@/i18n/config";
import { track } from "@/lib/analytics";
import { productHunt, productHuntLabel } from "@/lib/productHunt";

/** Link to our Product Hunt launch with the official badge; GA event `product_hunt_click` with the place on the site. */
export function ProductHuntBadge({ locale, section }: { locale: Locale; section: string }) {
  const { src, width, height } = productHunt.badge;
  return (
    <a
      href={productHunt.url}
      target="_blank"
      rel="noopener noreferrer"
      className="shrink-0 self-start rounded-[10px] transition-transform hover:-translate-y-0.5 motion-reduce:transform-none"
      onClick={() => track("product_hunt_click", { section })}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={productHuntLabel[locale]} width={width} height={height} className="h-[54px] w-auto max-w-none" />
    </a>
  );
}
