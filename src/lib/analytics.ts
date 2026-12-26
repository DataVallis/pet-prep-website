import { browserConsentPolicy, googleAllowedOn } from "./consentRegion.ts";
import { metaTrack } from "./metaPixel.ts";

/**
 * One Google Analytics event from the browser. gtag.js loads only after the visitor allows analytics; until
 * then the event just waits in this page's dataLayer and nothing is sent. Never throws: analytics is optional.
 * The events Meta also gets (with consent to advertising cookies) are listed in metaPixel.ts.
 * A US visitor's event on a page for children is dropped here, or it would wait and go out from the next page.
 * Parameters carry only what the page shows (no e-mail, no name, nothing about a child).
 */
export function track(event: string, params: Record<string, string>): void {
  try {
    if (googleAllowedOn(window.location.pathname, browserConsentPolicy())) (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.("event", event, params);
  } catch {
    /* analytics is optional */
  }
  metaTrack(event, params);
}
