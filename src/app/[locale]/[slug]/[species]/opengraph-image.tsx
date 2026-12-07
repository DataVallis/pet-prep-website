import { isLocale, pageSlugs, shopProductFromSlugs } from "@/i18n/config";
import { giftCopy } from "@/content/gift";
import { sales } from "@/content/promise-kit/sales.ts";
import { giftProductParams } from "@/lib/giftRoutes";
import { kitProductParams, promiseKitConfig } from "@/lib/promiseKit";
import { getDictionary } from "@/content";
import { registry, speciesBySlug } from "@/content/registry/registry";
import { getRegistryCopy } from "@/lib/registry/views";
import { ogImage, ogSize } from "@/lib/og";
import { careSpeciesParams, emergencyParams, isEmergencySlug } from "@/components/care/CarePages";
import { emergencyCopy } from "@/content/care/emergency";
import { careSpeciesBySlug, isCareSlug } from "@/content/care/care";
import { getCareCopy, speciesWords } from "@/content/care/copy";
import { coloringParams, isColoringSlug, resolveColoring } from "@/components/coloring/ColoringPages";
import { coloringSize } from "@/content/coloring/coloring";
import { isRealCostSlug, realCostBase, realCostCopy } from "@/content/realCost";
import { realCostBreedBySlug, realCostBreeds } from "@/lib/realCostRoutes";
import { isQuizSlug } from "@/content/quiz/slugs";
import { quizCopy } from "@/content/quiz";
import { quizChildParams } from "@/components/quiz/QuizPages";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

/** One share image per species and locale; breed and comparison pages below inherit it (cheap at 300 breeds). */
export const size = ogSize;
export const contentType = "image/png";
export const alt = "PetPrep";

export function generateStaticParams({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) return [];
  const locale = params.locale;
  return [...registry.species.map((s) => ({ slug: pageSlugs.animals[locale], species: s.slug[locale] })), ...careSpeciesParams(locale), ...emergencyParams(locale), ...coloringParams(locale), ...realCostBreeds().map(({ breed }) => ({ slug: realCostBase[locale], species: breed.slug[locale] })), quizChildParams(locale), ...giftProductParams(locale), ...kitProductParams(locale, promiseKitConfig().enabled)];
}

export default async function Image({ params }: { params: Promise<{ locale: string; slug: string; species: string }> }) {
  const { locale: l, slug, species } = await params;
  const locale = isLocale(l) ? l : "en";
  // Shop products (gift voucher, promise kit) under the shop since 2026-12-07: their own title.
  const product = shopProductFromSlugs(locale, slug, species);
  if (product) {
    const c = product === "promiseKit" ? sales[locale] : giftCopy[locale];
    return ogImage({ eyebrow: c.eyebrow, title: c.title, footer: `PetPrep · ${getDictionary(locale).meta.slogan}` });
  }
  if (isQuizSlug(locale, slug, species)) return ogImage({ eyebrow: quizCopy[locale].quizEyebrow, title: quizCopy[locale].quizTitle, footer: `PetPrep · ${getDictionary(locale).meta.slogan}` });
  if (isRealCostSlug(locale, slug)) {
    const hit = realCostBreedBySlug(locale, species);
    if (hit) {
      const c = realCostCopy(locale, hit.breed.name[locale], hit.profile);
      return ogImage({ eyebrow: c.eyebrow, title: c.title, footer: `PetPrep · ${getDictionary(locale).meta.slogan}` });
    }
  }
  if (isColoringSlug(locale, slug)) {
    const dict = getDictionary(locale);
    const page = resolveColoring(locale, species);
    // The colouring page itself on the share card (David 2026-10-31).
    const png = page ? await readFile(join(process.cwd(), "public/coloring", `${page.id}.png`), "base64") : undefined;
    return ogImage({
      eyebrow: dict.pages.coloring.eyebrow,
      title: page?.title[locale] ?? dict.pages.coloring.title,
      footer: `PetPrep · ${dict.meta.slogan}`,
      picture: png ? { png, ...coloringSize } : undefined,
    });
  }
  if (isCareSlug(locale, slug)) {
    const sp = careSpeciesBySlug(locale, species);
    const em = isEmergencySlug(locale, species);
    return ogImage({
      eyebrow: em ? emergencyCopy[locale].eyebrow : getCareCopy(locale).species.eyebrow,
      title: em ? emergencyCopy[locale].title : sp ? speciesWords(locale, sp.id).question : getCareCopy(locale).breadcrumb,
      footer: `PetPrep · ${getDictionary(locale).meta.slogan}`,
    });
  }
  const sp = speciesBySlug(locale, species);
  const c = getRegistryCopy(locale);
  return ogImage({
    eyebrow: c.catalogue.eyebrow,
    title: sp ? c.catalogue.title(sp.name[locale].many) : c.catalogue.eyebrow,
    footer: `PetPrep · ${getDictionary(locale).meta.slogan}`,
  });
}
