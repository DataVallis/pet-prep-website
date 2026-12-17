/**
 * One Google Analytics event from the browser. gtag.js only exists once ConsentAndAnalytics loaded it; with analytics
 * consent denied, Consent Mode sends it as a cookieless ping (no identifier). Never throws: analytics is optional.
 * Parameters carry only what the page shows (no e-mail, no name, nothing about a child).
 */
export function track(event: string, params: Record<string, string>): void {
  try {
    (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.("event", event, params);
  } catch {
    /* analytics is optional */
  }
}
