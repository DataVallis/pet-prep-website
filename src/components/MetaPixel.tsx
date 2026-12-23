"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect, useSyncExternalStore } from "react";
import { adsAllowed, subscribeConsent } from "@/components/Kockica";
import { pixelAllowedOn, pixelPageView, startPixel, stopPixel } from "@/lib/metaPixel";
import { site } from "@/lib/site";

/**
 * Meta Pixel (David 2026-12-23). Nothing is requested from Meta before the visitor allows advertising cookies, and the
 * script is not started on a page for children or a private page (lib/metaPixel.ts). One PageView per page, also when
 * the visitor moves inside the site. No <noscript> image from Meta's snippet: it would load without consent.
 */
export function MetaPixel() {
  const allowed = useSyncExternalStore(subscribeConsent, adsAllowed, () => false);
  const pathname = usePathname();
  const on = allowed && pixelAllowedOn(pathname);

  useEffect(() => {
    if (!allowed) stopPixel();
  }, [allowed]);

  useEffect(() => {
    if (!on) return;
    startPixel(site.metaPixelId);
    pixelPageView();
  }, [on, pathname]);

  return on ? <Script id="meta-pixel-js" src="https://connect.facebook.net/en_US/fbevents.js" strategy="lazyOnload" /> : null;
}
