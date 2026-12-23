import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { isLocale, locales, localeMeta, pathFor, screenLocale } from "@/i18n/config";
import { getDictionary } from "@/content";
import { site } from "@/lib/site";
import { graph, organizationLd, websiteLd } from "@/lib/jsonld";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { UtmCapture } from "@/components/UtmCapture";
import { ConsentDefaults, GoogleAnalytics } from "@/components/ConsentAndAnalytics";
import { GoogleTagManager } from "@/components/GoogleTagManager";
import { Kockica } from "@/components/Kockica";
import { MetaPixel } from "@/components/MetaPixel";
import { AppPrompt } from "@/components/AppPrompt";
import { PrivatePageGate } from "@/components/gift/PrivatePageGate";
import { fontClasses } from "../fonts";
import "../globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    metadataBase: new URL(site.url),
    applicationName: site.name,
    title: { default: dict.meta.siteTitle, template: `%s | ${site.name}` },
    description: dict.meta.siteDescription,
    keywords: dict.meta.keywords,
    authors: [{ name: site.name }],
    creator: site.name,
    publisher: site.name,
    category: "education",
    formatDetection: { telephone: false, email: false, address: false },
    manifest: "/manifest.webmanifest",
  };
}

export const viewport: Viewport = {
  themeColor: "#121614",
  width: "device-width",
  initialScale: 1,
};

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  return (
    <html lang={localeMeta[locale].htmlLang} className={fontClasses}>
      <head>
        <ConsentDefaults />
      </head>
      <body className="flex min-h-screen flex-col">
        <UtmCapture />
        <Kockica />
        <JsonLd data={graph(organizationLd(dict), websiteLd(dict))} />
        <Header locale={locale} dict={dict} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer locale={locale} dict={dict} />
        {/* Bar + pop-up asking for early access (store buttons once live); pages opt out or pick the wording with <AppPromptHint>. */}
        <AppPrompt
          locale={locale}
          copy={dict.appPrompt}
          formCopy={dict.earlyAccess}
          privacyHref={pathFor(locale, "privacy")}
          screenSrc={`/screens/${screenLocale(locale)}/hud.webp`}
          stores={site.launchState === "live" && site.stores.ios && site.stores.android ? { ios: site.stores.ios, android: site.stores.android, iosLabel: dict.cta.ios, androidLabel: dict.cta.android, barLabel: dict.cta.primary } : null}
        />
        {/* No third-party scripts on the gift thanks / redeem pages and /auth/return (code, sign-in e-mail and password or the sign-in token are there): M6-S01, M6-S01b. */}
        <PrivatePageGate>
          <GoogleAnalytics />
          <GoogleTagManager />
        </PrivatePageGate>
        {/* Has its own page rule (lib/metaPixel.ts): the private pages above and the pages for children. */}
        <MetaPixel />
      </body>
    </html>
  );
}
