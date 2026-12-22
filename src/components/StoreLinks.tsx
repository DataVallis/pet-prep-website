"use client";

import Link from "next/link";
import { useSyncExternalStore, type MouseEvent, type ReactNode } from "react";
import { track } from "@/lib/analytics";
import { storeForDevice, type Store, type StoreUrls } from "@/lib/stores";

const never = () => () => {};
const deviceStore = () => storeForDevice(navigator.userAgent, navigator.maxTouchPoints);

/**
 * Store buttons: a phone sees only its own store, a computer both. The server renders both, so they also work
 * without JavaScript. GA event `store_click` with the store and the place on the site.
 */
export function StoreLinks({ stores, labels, section, onStore }: { stores: StoreUrls; labels: Record<Store, string>; section: string; onStore?: (store: Store) => void }) {
  const own = useSyncExternalStore<Store | null>(never, deviceStore, () => null);
  const shown: Store[] = own ? [own] : ["ios", "android"];
  return (
    <div className="flex flex-wrap gap-3">
      {shown.map((s) => (
        <a
          key={s}
          href={stores[s]}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary"
          onClick={() => {
            track("store_click", { store: s, section });
            onStore?.(s);
          }}
        >
          <PhoneIcon />
          {labels[s]}
        </a>
      ))}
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

function PhoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="6" y="2" width="12" height="20" rx="3" />
      <path d="M11 18h2" />
    </svg>
  );
}
