/**
 * Meta Pixel (David 2026-12-23): measures our ads on Facebook and Instagram. Loaded only after the visitor allows
 * advertising cookies (src/components/MetaPixel.tsx) and silent on pages for children and on private pages.
 * Events carry no e-mail, name or anything about a child. Automatic events are off (`autoConfig` false).
 */
import { locales, pathFor } from "../i18n/config.ts";
import { isGiftPrivatePath } from "./gift.ts";

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: Fbq;
  loaded: boolean;
  version: string;
  disablePushState: boolean;
};
type PixelWindow = { fbq?: Fbq; _fbq?: Fbq };

const childPaths: readonly string[] = locales.flatMap((l) => (["kids", "coloring", "curio"] as const).map((k) => pathFor(l, k)));

/** False on the children's section (hub, colouring pages, Curio) and on the pages that show a voucher code or a sign-in. */
export function pixelAllowedOn(pathname: string | null | undefined): boolean {
  if (!pathname || isGiftPrivatePath(pathname)) return false;
  const p = pathname.replace(/^\/en(?=\/)/, "").replace(/\/+$/, "");
  return !childPaths.some((c) => p === c || p.startsWith(`${c}/`));
}

/** Our GA4 event → Meta event. `standard` = one of Meta's own names, which ads can optimise for without extra set-up. */
const EVENTS: Record<string, { name: string; standard: boolean; params: readonly string[] }> = {
  begin_checkout: { name: "InitiateCheckout", standard: true, params: ["item_id"] },
  store_click: { name: "StoreClick", standard: false, params: ["store", "section"] },
  app_prompt_view: { name: "PopupView", standard: false, params: ["prompt"] },
  early_access_signup: { name: "Lead", standard: true, params: [] },
};

/** The `fbq` call for one of our events, or null when Meta does not get it. */
export function metaCall(event: string, params: Record<string, string>): unknown[] | null {
  const e = Object.hasOwn(EVENTS, event) ? EVENTS[event] : undefined;
  if (!e) return null;
  const own: Record<string, string> = {};
  for (const k of e.params) if (params[k]) own[k === "item_id" ? "content_name" : k] = params[k];
  return [e.standard ? "track" : "trackCustom", e.name, own];
}

/** Does nothing until the pixel has started, so nothing is kept for later from a visitor who has not consented. */
export function metaTrack(event: string, params: Record<string, string> = {}): void {
  try {
    const fbq = (window as unknown as PixelWindow).fbq;
    const call = metaCall(event, params);
    if (fbq && call && pixelAllowedOn(window.location.pathname)) fbq(...call);
  } catch {
    /* ad measurement is optional */
  }
}

/** Meta's base code without its script tag: defines `fbq` (a queue until fbevents.js arrives). Call only with consent. */
export function startPixel(id: string): void {
  const w = window as unknown as PixelWindow;
  if (!w.fbq) {
    const n = function (...args: unknown[]) {
      if (n.callMethod) n.callMethod(...args);
      else n.queue.push(args);
    } as Fbq;
    n.push = n;
    n.loaded = true;
    n.version = "2.0";
    n.queue = [];
    // Page views inside the site are sent by MetaPixel.tsx, which skips the pages above.
    n.disablePushState = true;
    w.fbq = n;
    w._fbq ??= n;
    n("set", "autoConfig", false, id);
    n("init", id);
  }
  w.fbq("consent", "grant");
}

/** After a withdrawal the script stays on the open page but sends nothing. */
export function stopPixel(): void {
  (window as unknown as PixelWindow).fbq?.("consent", "revoke");
}

export function pixelPageView(): void {
  (window as unknown as PixelWindow).fbq?.("track", "PageView");
}
