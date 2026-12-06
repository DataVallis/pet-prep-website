import "server-only";
import type { Locale } from "@/i18n/config";
import { site, type LegalEntity } from "@/lib/site";
import en from "./en";
import sl from "./sl";
import de from "./de";
import fr from "./fr";
import es from "./es";
import it from "./it";
import pt from "./pt";
import nl from "./nl";
import pl from "./pl";
import cs from "./cs";
import hr from "./hr";
import sv from "./sv";
import da from "./da";
import fi from "./fi";
import nb from "./nb";
import type { Dictionary } from "./types";

/** One dictionary per site language — a new language adds its file here (TypeScript lists missing keys). */
const dictionaries: Record<Locale, Dictionary> = { en, sl, de, fr, es, it, pt, nl, pl, cs, hr, sv, da, fi, nb };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** e.g. "Cesta k Tamu 12, 2000 Maribor, Slovenia". */
export function companyAddress(locale: Locale, c: LegalEntity = site.company): string {
  return `${c.street}, ${c.postalCode} ${c.city}, ${c.country[locale]}`;
}

/** Labels of the company identifiers, per language. */
export const companyIdLabels: Record<Locale, { vat: string; vatPayer: string; taxNumber: string; notVatPayer: string; registration: string; legalName: string; address: string; web: string }> = {
  en: { vat: "VAT ID", vatPayer: "registered for VAT", taxNumber: "Tax number", notVatPayer: "not registered for VAT", registration: "Company registration no.", legalName: "Company", address: "Registered address", web: "Website" },
  sl: { vat: "ID za DDV", vatPayer: "zavezanec za DDV", taxNumber: "Davčna številka", notVatPayer: "ni zavezanec za DDV", registration: "Matična številka", legalName: "Podjetje", address: "Sedež", web: "Spletna stran" },
  de: { vat: "USt-IdNr.", vatPayer: "umsatzsteuerpflichtig", taxNumber: "Steuernummer", notVatPayer: "nicht umsatzsteuerpflichtig", registration: "Registernummer", legalName: "Unternehmen", address: "Sitz", web: "Website" },
  fr: { vat: "N° de TVA", vatPayer: "assujetti à la TVA", taxNumber: "Numéro fiscal", notVatPayer: "non assujetti à la TVA", registration: "Numéro d’immatriculation", legalName: "Société", address: "Siège social", web: "Site web" },
  es: { vat: "NIF-IVA", vatPayer: "sujeto pasivo del IVA", taxNumber: "Número de identificación fiscal", notVatPayer: "no sujeto pasivo del IVA", registration: "Número de registro mercantil", legalName: "Empresa", address: "Domicilio social", web: "Sitio web" },
  it: { vat: "Partita IVA", vatPayer: "soggetto passivo IVA", taxNumber: "Codice fiscale", notVatPayer: "non soggetto passivo IVA", registration: "Numero di registrazione", legalName: "Ragione sociale", address: "Sede legale", web: "Sito web" },
  pt: { vat: "N.º de IVA", vatPayer: "sujeito passivo de IVA", taxNumber: "Número de identificação fiscal", notVatPayer: "não sujeito passivo de IVA", registration: "Número de registo", legalName: "Denominação social", address: "Sede", web: "Sítio web" },
  nl: { vat: "Btw-identificatienummer", vatPayer: "btw-plichtig", taxNumber: "Fiscaal nummer", notVatPayer: "niet btw-plichtig", registration: "Inschrijvingsnummer", legalName: "Bedrijf", address: "Statutaire zetel", web: "Website" },
  pl: { vat: "Numer VAT UE", vatPayer: "czynny podatnik VAT", taxNumber: "Numer identyfikacji podatkowej", notVatPayer: "niebędący czynnym podatnikiem VAT", registration: "Numer rejestrowy", legalName: "Nazwa firmy", address: "Siedziba", web: "Strona internetowa" },
  cs: { vat: "DIČ", vatPayer: "plátce DPH", taxNumber: "Daňové číslo", notVatPayer: "neplátce DPH", registration: "IČO", legalName: "Obchodní firma", address: "Sídlo", web: "Webové stránky" },
  hr: { vat: "PDV ID broj", vatPayer: "obveznik PDV-a", taxNumber: "Porezni broj", notVatPayer: "nije obveznik PDV-a", registration: "Matični broj", legalName: "Naziv tvrtke", address: "Sjedište", web: "Mrežna stranica" },
  sv: { vat: "Momsregistreringsnummer", vatPayer: "momsregistrerat", taxNumber: "Skattenummer", notVatPayer: "ej momsregistrerat", registration: "Organisationsnummer", legalName: "Företagsnamn", address: "Säte", web: "Webbplats" },
  da: { vat: "Momsregistreringsnummer", vatPayer: "momsregistreret", taxNumber: "Skattenummer", notVatPayer: "ikke momsregistreret", registration: "Registreringsnummer", legalName: "Virksomhedsnavn", address: "Hjemsted", web: "Websted" },
  fi: { vat: "ALV-tunniste", vatPayer: "arvonlisäverovelvollinen", taxNumber: "Verotunniste", notVatPayer: "ei arvonlisäverovelvollinen", registration: "Rekisterinumero", legalName: "Yritys", address: "Rekisteröity osoite", web: "Verkkosivusto" },
  nb: { vat: "MVA-nummer", vatPayer: "registrert for merverdiavgift", taxNumber: "Skattenummer", notVatPayer: "ikke registrert for merverdiavgift", registration: "Organisasjonsnummer", legalName: "Foretaksnavn", address: "Forretningsadresse", web: "Nettsted" },
};

/**
 * The tax identifier as [label, value]: the VAT ID for a VAT-registered business ("VAT ID", "SI36130800 (registered
 * for VAT)"), otherwise the tax number ("Tax number", "72832231 (not registered for VAT)").
 */
export function companyTaxId(locale: Locale, c: LegalEntity = site.company): [string, string] {
  const l = companyIdLabels[locale];
  return c.vatRegistered && c.vatId ? [l.vat, `${c.vatId} (${l.vatPayer})`] : [l.taxNumber, `${c.taxNumber} (${l.notVatPayer})`];
}

/** e.g. "Tax number 72832231 (not registered for VAT), company registration no. 7645902000". */
export function companyIds(locale: Locale, c: LegalEntity = site.company): string {
  const l = companyIdLabels[locale];
  const [taxLabel, taxValue] = companyTaxId(locale, c);
  // German capitalises nouns: keep the label as written.
  const reg = locale === "de" ? l.registration : `${l.registration.charAt(0).toLowerCase()}${l.registration.slice(1)}`;
  // The tax number label follows "; " in running text, so lowercase it like the registration label (VAT labels such as "ID za DDV" stay as written).
  const tax = locale === "de" || (c.vatRegistered && c.vatId) ? taxLabel : `${taxLabel.charAt(0).toLowerCase()}${taxLabel.slice(1)}`;
  return `${tax} ${taxValue}, ${reg} ${c.registrationNumber}`;
}

/** Fills {company}, {address}, {companyIds}, {distributor}, {distributorAddress}, {distributorIds}, {privacyEmail}… placeholders used in legal texts. */
export function fillPlaceholders(text: string, locale: Locale): string {
  const filled = text
    .replaceAll("{distributorIds}", companyIds(locale, site.storeDistributor))
    .replaceAll("{distributorAddress}", companyAddress(locale, site.storeDistributor))
    .replaceAll("{distributor}", site.storeDistributor.legalName)
    .replaceAll("{company}", site.company.legalName)
    .replaceAll("{address}", companyAddress(locale))
    .replaceAll("{companyIds}", companyIds(locale))
    .replaceAll("{city}", site.company.city)
    .replaceAll("{country}", site.company.country[locale])
    .replaceAll("{privacyEmail}", site.email.privacy)
    .replaceAll("{helloEmail}", site.email.hello)
    .replaceAll("{termsEmail}", site.email.terms);
  // A sentence that ends with a legal name ending in a dot ("PetPrep d.o.o.", "… s.p.") must not end in "..".
  return [site.company.legalName, site.storeDistributor.legalName]
    .filter((name) => name.endsWith("."))
    .reduce((t, name) => t.replaceAll(`${name}.`, name), filled);
}
