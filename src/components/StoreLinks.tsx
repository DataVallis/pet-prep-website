"use client";

import Link from "next/link";
import { useSyncExternalStore, type MouseEvent, type ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import { track } from "@/lib/analytics";
import { storeBadge } from "@/lib/storeBadges";
import { storeForDevice, type Store, type StoreUrls } from "@/lib/stores";

const never = () => () => {};
const deviceStore = () => storeForDevice(navigator.userAgent, navigator.maxTouchPoints);

const badgeSize = { header: "h-9 min-[375px]:h-10", sm: "h-10", md: "h-14", lg: "h-[60px] sm:h-16" };

/**
 * Store buttons (the official badges): a phone sees only its own store, a computer both. The server renders both, so
 * they also work without JavaScript; with `ownOnly` nothing is shown until a phone is recognised (narrow header).
 * GA event `store_click` with the store and the place on the site.
 */
export function StoreLinks({ stores, locale, labels, section, size = "md", ownOnly = false, onStore }: { stores: StoreUrls; locale: Locale; labels: Record<Store, string>; section: string; size?: keyof typeof badgeSize; ownOnly?: boolean; onStore?: (store: Store) => void }) {
  const own = useSyncExternalStore<Store | null>(never, deviceStore, () => null);
  const shown: Store[] = own ? [own] : ownOnly ? [] : ["ios", "android"];
  if (!shown.length) return null;
  return (
    <div className={`flex gap-3 ${size === "header" ? "" : "flex-wrap"}`}>
      {shown.map((s) => {
        const badge = storeBadge(s, locale);
        return (
          <a
            key={s}
            href={stores[s]}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded-[10px] transition-transform hover:-translate-y-0.5 motion-reduce:transform-none"
            onClick={() => {
              track("store_click", { store: s, section });
              onStore?.(s);
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={badge.src} alt={labels[s]} width={badge.width} height={badge.height} className={`${badgeSize[size]} w-auto max-w-none`} />
          </a>
        );
      })}
    </div>
  );
}

/**
 * One call to action for every device: on a phone it opens the visitor's own store, on a computer (and without
 * JavaScript) it follows `href` to the place with both store buttons.
 */
export function StoreCta({ stores, href, section, className, onClick, children }: { stores: StoreUrls; href: string; section: string; className?: string; onClick?: () => void; children: ReactNode }) {
  function go(e: MouseEvent<HTMLAnchorElement>) {
    onClick?.();
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const own = deviceStore();
    if (own) {
      e.preventDefault();
      track("store_click", { store: own, section });
      window.location.assign(stores[own]);
      return;
    }
    // A plain hash link does nothing once the hash is already in the URL: scroll there on every click.
    const target = document.getElementById(href.split("#")[1] ?? "");
    if (!target) return;
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }
  return <Link href={href} className={className} onClick={go}>{children}</Link>;
}
