import type { Locale } from "@/i18n/config";
import type { Store } from "./stores";

/**
 * Official »Download on the App Store« / »Get it on Google Play« badges, one per language, in public/badges.
 * The artwork belongs to Apple and Google: never redraw, recolour, crop or translate it by hand. A new site
 * language needs both files (Apple: toolbox.marketingtools.apple.com, Google: play.google.com/intl/en_us/badges).
 */

/** Width of the App Store badge at 40 px height; the languages not listed are 120 px wide. */
const iosWidth: Partial<Record<Locale, number>> = { sl: 122, fr: 127, hr: 128, fi: 143 };

export function storeBadge(store: Store, locale: Locale): { src: string; width: number; height: number } {
  return { src: `/badges/${store}-${locale}.svg`, width: store === "ios" ? (iosWidth[locale] ?? 120) : 136, height: 40 };
}

/** Trademark line under the badges in the footer. */
export const storeTrademarks: Record<Locale, string> = {
  en: "Apple, the Apple logo and App Store are trademarks of Apple Inc. Google Play and the Google Play logo are trademarks of Google LLC.",
  sl: "Apple, logotip Apple in App Store so blagovne znamke družbe Apple Inc. Google Play in logotip Google Play sta blagovni znamki družbe Google LLC.",
  de: "Apple, das Apple-Logo und App Store sind Marken der Apple Inc. Google Play und das Google Play-Logo sind Marken von Google LLC.",
  fr: "Apple, le logo Apple et App Store sont des marques d’Apple Inc. Google Play et le logo Google Play sont des marques de Google LLC.",
  es: "Apple, el logotipo de Apple y App Store son marcas comerciales de Apple Inc. Google Play y el logotipo de Google Play son marcas comerciales de Google LLC.",
  it: "Apple, il logo Apple e App Store sono marchi di Apple Inc. Google Play e il logo di Google Play sono marchi di Google LLC.",
  pt: "Apple, o logótipo da Apple e App Store são marcas comerciais da Apple Inc. Google Play e o logótipo do Google Play são marcas comerciais da Google LLC.",
  nl: "Apple, het Apple-logo en App Store zijn handelsmerken van Apple Inc. Google Play en het Google Play-logo zijn handelsmerken van Google LLC.",
  pl: "Apple, logo Apple i App Store są znakami towarowymi Apple Inc. Google Play i logo Google Play są znakami towarowymi Google LLC.",
  cs: "Apple, logo Apple a App Store jsou ochranné známky společnosti Apple Inc. Google Play a logo Google Play jsou ochranné známky společnosti Google LLC.",
  hr: "Apple, logotip Apple i App Store zaštitni su znakovi tvrtke Apple Inc. Google Play i logotip Google Play zaštitni su znakovi tvrtke Google LLC.",
  sv: "Apple, Apples logotyp och App Store är varumärken som tillhör Apple Inc. Google Play och Google Play-logotypen är varumärken som tillhör Google LLC.",
  da: "Apple, Apple-logoet og App Store er varemærker tilhørende Apple Inc. Google Play og Google Play-logoet er varemærker tilhørende Google LLC.",
  fi: "Apple, Apple-logo ja App Store ovat Apple Inc:n tavaramerkkejä. Google Play ja Google Play -logo ovat Google LLC:n tavaramerkkejä.",
  nb: "Apple, Apple-logoen og App Store er varemerker som tilhører Apple Inc. Google Play og Google Play-logoen er varemerker som tilhører Google LLC.",
};
