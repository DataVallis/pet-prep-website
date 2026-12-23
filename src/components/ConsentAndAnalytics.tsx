import Script from "next/script";
import { consentModeDefaultsSnippet } from "@datavallis/consent";
import { site } from "@/lib/site";

/**
 * Google Consent Mode v2 defaults (everything denied, from Kockica) + GA4 config, inline in <head> so they
 * run before any Google tag. gtag.js itself is added through next/script (lazyOnload, because
 * afterInteractive puts a preload link in the HTML and the browser would contact Google before consent), after the
 * Kockica banner (src/components/Kockica.tsx) has initialised, which holds it back until the visitor allows
 * "Analytics" (googleMode "basic": nothing is requested from Google before consent). CookieYes was replaced by Kockica on 2026-11-04.
 * Google Tag Manager (GTM-5JBNQD93, David 2026-11-05) has its own component (GoogleTagManager.tsx).
 */
const consentDefault = `${consentModeDefaultsSnippet()}gtag("js",new Date());gtag("config","${site.gaMeasurementId}");dataLayer.push({"gtm.start":new Date().getTime(),event:"gtm.js"});`;

export function ConsentDefaults() {
  return <script id="consent-default" dangerouslySetInnerHTML={{ __html: consentDefault }} />;
}

export function GoogleAnalytics() {
  return <Script id="gtag-js" src={`https://www.googletagmanager.com/gtag/js?id=${site.gaMeasurementId}`} strategy="lazyOnload" />;
}
