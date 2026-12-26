"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useSyncExternalStore } from "react";
import { subscribeConsent, tagsAllowed } from "@/components/Kockica";
import { browserConsentPolicy, googleAllowedOn } from "@/lib/consentRegion";
import { site } from "@/lib/site";

/**
 * Google Tag Manager (GTM-5JBNQD93, David 2026-11-05). Kockica never blocks the container itself, only what it adds,
 * so we load it ourselves: not before the visitor allows analytics or advertising cookies. After a later withdrawal
 * the container stays on the open page, but its tags follow Consent Mode (denied); it is gone on the next page load.
 * In the USA it is not loaded on the pages for children (lib/consentRegion.ts).
 */
export function GoogleTagManager() {
  const allowed = useSyncExternalStore(subscribeConsent, tagsAllowed, () => false);
  const pathname = usePathname();
  if (!allowed || !googleAllowedOn(pathname, browserConsentPolicy())) return null;
  return <Script id="gtm-js" src={`https://www.googletagmanager.com/gtm.js?id=${site.gtmId}`} strategy="lazyOnload" />;
}
