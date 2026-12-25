import { isBadgeSvg, productHunt } from "@/lib/productHunt";

/**
 * Official Product Hunt badge with the current vote count, fetched by our server and kept for 10 minutes. The
 * visitor's browser never contacts Product Hunt before a click. If Product Hunt does not answer, the last good copy
 * is served, or the stored one from public/badges.
 */
export const dynamic = "force-dynamic";

const TTL = 10 * 60 * 1000;
const RETRY = 60 * 1000;
let last: string | null = null;
let checkAgain = 0;
let pending: Promise<void> | null = null;

async function refresh(): Promise<void> {
  let ok = false;
  try {
    const res = await fetch(productHunt.source, { cache: "no-store", signal: AbortSignal.timeout(4000) });
    const svg = res.ok ? await res.text() : "";
    if (isBadgeSvg(svg)) {
      last = svg;
      ok = true;
    }
  } catch {
    /* the last good copy stays */
  }
  checkAgain = Date.now() + (ok ? TTL : RETRY);
}

export async function GET(): Promise<Response> {
  if (Date.now() >= checkAgain) {
    pending ??= refresh().finally(() => { pending = null; });
    // Only the very first visitor waits; later ones get the last copy while a new one is fetched.
    if (!last) await pending;
  }
  if (!last) {
    return new Response(null, { status: 307, headers: { Location: productHunt.badge.fallback, "Cache-Control": "no-store" } });
  }
  return new Response(last, {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=300",
      // The file comes from another company: opened on its own it may not run or load anything.
      "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; sandbox",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
