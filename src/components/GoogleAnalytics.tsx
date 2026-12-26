"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useSyncExternalStore } from "react";
import { browserConsentPolicy, googleAllowedOn } from "@/lib/consentRegion";
import { site } from "@/lib/site";

const never = () => () => {};

/**
 * gtag.js for GA4. Kockica holds it back until analytics cookies are allowed (see ConsentAndAnalytics.tsx). In the USA it is
 * not added on the pages for children; once it is on the page, Kockica.tsx also silences it there.
 */
export function GoogleAnalytics() {
  const pathname = usePathname();
  const on = useSyncExternalStore(never, () => googleAllowedOn(pathname, browserConsentPolicy()), () => false);
  return on ? <Script id="gtag-js" src={`https://www.googletagmanager.com/gtag/js?id=${site.gaMeasurementId}`} strategy="lazyOnload" /> : null;
}
