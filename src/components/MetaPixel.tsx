"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect, useState, useSyncExternalStore } from "react";
import { adsAllowed, subscribeConsent } from "@/components/Kockica";
import { pixelAllowedOn, pixelPageView, preparePixel, stopPixel } from "@/lib/metaPixel";
import { site } from "@/lib/site";

/**
 * Meta Pixel (David 2026-12-23). Nothing is requested from Meta before the visitor allows advertising cookies (on by default in the USA, lib/consentRegion.ts), and the
 * script is not started on a page for children or a private page (lib/metaPixel.ts). One PageView per page, also when
 * the visitor moves inside the site, and only once the script has loaded: a call queued before that would report the page
 * open at that later moment, which may be one for children. No <noscript> image from Meta's snippet: it would load without consent.
 */
export function MetaPixel() {
  const allowed = useSyncExternalStore(subscribeConsent, adsAllowed, () => false);
  const pathname = usePathname();
  const on = allowed && pixelAllowedOn(pathname);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (allowed) preparePixel();
    else stopPixel();
  }, [allowed]);

  useEffect(() => {
    if (on && loaded) pixelPageView(site.metaPixelId);
  }, [on, loaded, pathname]);

  return on ? <Script id="meta-pixel-js" src="https://connect.facebook.net/en_US/fbevents.js" strategy="lazyOnload" onReady={() => setLoaded(true)} /> : null;
}
