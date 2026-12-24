import { pathFor, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/content/types";
import { liveStores } from "@/lib/site";
import { withBreed } from "@/lib/earlyAccess";
import { EarlyAccessForm } from "./EarlyAccessForm";
import { EarlyAccessLink } from "./EarlyAccessLink";
import { StoreCta, StoreLinks } from "./StoreLinks";

type Variant = "primary" | "mint" | "secondary";

const variantClass: Record<Variant, string> = {
  primary: "btn btn-primary",
  mint: "btn btn-mint",
  secondary: "btn btn-secondary",
};

export const EARLY_ACCESS_ID = "early-access";

/** Link to the early-access form (once live: the store buttons in the same place); from a breed context pass the breed id so the form names it (`?breed=<id>`). */
export function earlyAccessHref(locale: Locale, breed?: string) {
  return withBreed(`${pathFor(locale, "home")}#${EARLY_ACCESS_ID}`, breed);
}

/**
 * The main call to action. Before launch it jumps to the early-access email form;
 * once the app is live a phone goes to its own store and a computer to the store buttons on the home page.
 */
export function PrimaryCta({
  locale,
  dict,
  label,
  variant = "primary",
  className = "",
}: {
  locale: Locale;
  dict: Dictionary;
  label?: string;
  variant?: Variant;
  className?: string;
}) {
  if (liveStores) {
    return (
      <StoreCta stores={liveStores} href={earlyAccessHref(locale)} section="cta" className={`${variantClass[variant]} ${className}`}>
        {label ?? dict.cta.primary}
      </StoreCta>
    );
  }
  return (
    <EarlyAccessLink href={earlyAccessHref(locale)} targetId={EARLY_ACCESS_ID} className={`${variantClass[variant]} ${className}`}>
      {dict.cta.earlyAccess}
    </EarlyAccessLink>
  );
}

/** Store buttons once live; the early-access form before launch. */
export function StoreButtons({ locale, dict, tone = "mint", section = "footer", size, breed }: { locale: Locale; dict: Dictionary; tone?: "light" | "dark" | "mint"; section?: string; size?: "sm" | "md" | "lg"; breed?: { id: string; name: string; species: "dog" | "cat" } }) {
  if (liveStores) return <StoreLinks stores={liveStores} locale={locale} labels={{ ios: dict.cta.ios, android: dict.cta.android }} section={section} size={size} />;
  return <EarlyAccessForm locale={locale} copy={dict.earlyAccess} privacyHref={pathFor(locale, "privacy")} tone={tone} section={section} breed={breed} />;
}
