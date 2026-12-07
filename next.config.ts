import type { NextConfig } from "next";
import { englishOnlyPages, locales, pageSlugs } from "./src/i18n/config";
import { realCostLegacy, realCostPath } from "./src/content/realCost";
import { legacyProductRedirects } from "./src/lib/gift";

const nextConfig: NextConfig = {
  // Self-contained server for the Docker image (Dockerfile).
  output: "standalone",
  poweredByHeader: false,
  // Branded 404 for unmatched URLs (src/app/global-not-found.tsx): the root layout is under [locale].
  experimental: {
    globalNotFound: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // Breed portraits carry a content hash (?v=…) so a regenerated photo is never served from cache.
    localPatterns: [{ pathname: "/animals/**" }, { pathname: "/**", search: "" }],
  },
  async redirects() {
    return [
      // English-only pages (David 2026-11-01: /investors): every other language's URL → the English one.
      ...englishOnlyPages.flatMap((key) =>
        locales
          .filter((l) => l !== "en")
          .map((l) => ({ source: `/${l}/${pageSlugs[key][l]}`, destination: `/${pageSlugs[key].en}`, permanent: true })),
      ),
      // The app's sign-up screen links to these short Slovenian paths.
      { source: "/pogoji", destination: "/sl/pogoji", permanent: true },
      { source: "/zasebnost", destination: "/sl/zasebnost", permanent: true },
      { source: "/terms-of-use", destination: "/terms", permanent: true },
      { source: "/privacy-policy", destination: "/privacy", permanent: true },
      // Renamed 2026-10-08: the real pet can be adopted or bought.
      { source: "/after-adoption", destination: "/when-it-comes-home", permanent: true },
      { source: "/sl/po-posvojitvi", destination: "/sl/ko-pride-domov", permanent: true },
      // Breed register preview URLs (PR #9, never deployed) → animal register (M5-R11, 2026-10-10).
      { source: "/breeds", destination: "/animals/dogs", permanent: true },
      { source: "/breeds/:breed", destination: "/animals/dogs/:breed", permanent: true },
      { source: "/sl/pasme", destination: "/sl/zivali/psi", permanent: true },
      { source: "/sl/pasme/:breed", destination: "/sl/zivali/psi/:breed", permanent: true },
      // "How much work is a Labrador?" (M6-S04) became one page per breed (M6-S07, David 2026-11-16).
      ...realCostLegacy.map((r) => ({ source: r.source, destination: realCostPath(r.locale, r.breedSlug), permanent: true })),
      // Shop products moved under the shop (David 2026-12-07: »naj bo lepo shop/gift«): /gift → /shop/gift,
      // /sl/darilni-bon → /sl/trgovina/darilni-bon, the kit and both thank-you pages likewise, every language.
      ...legacyProductRedirects().map((r) => ({ ...r, permanent: true })),
      // Standard Poodle SL name: "Veliki koder" (David 2026-10-10), first published as "Veliki pudelj".
      { source: "/sl/zivali/psi/veliki-pudelj", destination: "/sl/zivali/psi/veliki-koder", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        // App screens are static pre-sized WebP files; cache them a day, refresh in the background.
        source: "/:dir(screens|video)/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
    ];
  },
};

export default nextConfig;
