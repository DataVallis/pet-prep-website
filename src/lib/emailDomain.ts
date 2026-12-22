/**
 * Tells a made-up e-mail domain from a real one (David 2026-12-22: known fake addresses are refused at the form).
 * Runs in the browser (every form, through lib/emailSignup.ts, and the calculator bundle) and on the server
 * (/api/subscribe), so keep it small and dependency-free. The PetPrep API has the same lists
 * (pet-prep backend/app/Support/EmailDomain.php) — change both.
 */

/** Top-level names that never exist on the internet (RFC 2606, RFC 6761, RFC 6762, RFC 7686, ICANN .internal). */
const RESERVED_TLDS = new Set(["test", "example", "invalid", "localhost", "local", "internal", "onion", "alt", "arpa"]);
/** Reserved example domains (RFC 2606) and the usual made-up ones; subdomains included. */
const PLACEHOLDER_DOMAINS = new Set(["example.com", "example.net", "example.org", "example.edu", "test.com", "domain.com", "asdf.com"]);

/** Lower-case domain of an address, without a trailing dot ("" when there is none). */
export function emailDomain(email: string): string {
  const at = email.lastIndexOf("@");
  return at < 0 ? "" : email.slice(at + 1).trim().toLowerCase().replace(/\.+$/, "");
}

/** The domain or one of its parents (never the bare top-level name) is in the set: a.b.com → a.b.com, b.com. */
export function domainIn(domain: string, set: ReadonlySet<string>): boolean {
  const labels = domain.split(".");
  return labels.some((_, i) => i < labels.length - 1 && set.has(labels.slice(i).join(".")));
}

/** example.com, *.test, localhost … — an address there cannot belong to anyone. */
export function isFakeEmail(email: string): boolean {
  const domain = emailDomain(email);
  if (!domain.includes(".")) return true;
  return RESERVED_TLDS.has(domain.slice(domain.lastIndexOf(".") + 1)) || domainIn(domain, PLACEHOLDER_DOMAINS);
}
