"use client";

import type { ReactNode } from "react";
import { track } from "@/lib/analytics";

/**
 * Colouring-page actions with a Google Analytics event each (David 2026-12-17: »beležimo downloade pobarvank«):
 * `coloring_print` and `coloring_download` with the page id (`book` for the whole book), the format and the language.
 * GA4 → Reports → Engagement → Events (or Explore, breakdown by `coloring_page` / `file_format`).
 */
type Where = { page: string; locale: string };

/** Prints only the colouring sheet (print CSS in globals.css: `.print-sheet`). */
export function PrintButton({ label, page, locale }: { label: string } & Where) {
  return (
    <button
      type="button"
      onClick={() => {
        track("coloring_print", { coloring_page: page, language: locale });
        window.print();
      }}
      className="inline-flex h-12 items-center justify-center rounded-xl bg-graphite px-5 font-semibold text-white hover:opacity-90"
    >
      {label}
    </button>
  );
}

/** A download link (PDF / PNG) that reports which file was taken. */
export function DownloadLink({ href, format, page, locale, className, children }: { href: string; format: string; className: string; children: ReactNode } & Where) {
  return (
    <a href={href} download className={className} onClick={() => track("coloring_download", { coloring_page: page, file_format: format, language: locale })}>
      {children}
    </a>
  );
}
