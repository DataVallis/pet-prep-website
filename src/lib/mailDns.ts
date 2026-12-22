import { promises as dns } from "node:dns";

export type MailResolver = {
  resolveMx: (domain: string) => Promise<{ exchange: string }[]>;
  resolve4: (domain: string) => Promise<string[]>;
  resolve6: (domain: string) => Promise<string[]>;
};

/** Records of one type; [] = the domain or the record does not exist, null = DNS gave no answer. */
async function records<T>(query: Promise<T[]>): Promise<T[] | null> {
  try {
    return await query;
  } catch (e) {
    const code = (e as NodeJS.ErrnoException).code;
    return code === "ENOTFOUND" || code === "ENODATA" ? [] : null;
  }
}

/** A domain that always has an MX: when even this one has none, DNS is broken, not the address. */
const CONTROL_DOMAIN = "gmail.com";

/**
 * Server only. Can the domain receive mail: an MX record, or an address record when it has no MX (RFC 5321); a
 * "null MX" (RFC 7505) means it accepts none. Without an answer from DNS the domain counts as real, so an outage
 * never loses a sign-up. Same rule as the PetPrep API (App\Support\EmailDomain::acceptsMail).
 */
export async function acceptsMail(domain: string, resolver: MailResolver = new dns.Resolver({ timeout: 2000, tries: 2 })): Promise<boolean> {
  const mx = await records(resolver.resolveMx(domain));
  if (mx === null) return true;
  if (mx.length) return mx.some((r) => r.exchange !== "" && r.exchange !== ".");
  const [a, aaaa] = await Promise.all([records(resolver.resolve4(domain)), records(resolver.resolve6(domain))]);
  if (a?.length || aaaa?.length) return true;
  if (a === null || aaaa === null) return true;
  // A broken resolver can answer "does not exist" for everything, so a refusal needs a working control lookup.
  return !(await records(resolver.resolveMx(CONTROL_DOMAIN)))?.length;
}
