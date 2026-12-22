import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { domainIn, emailDomain, isFakeEmail } from "./emailDomain.ts";
import { acceptsMail, type MailResolver } from "./mailDns.ts";

const disposable = new Set(JSON.parse(readFileSync(new URL("../data/disposable-email-domains.json", import.meta.url), "utf8")) as string[]);
const real = ["parent@gmail.com", "claricea@onet.pl", "a@siol.net", "a@icloud.com", "a@privaterelay.appleid.com", "a@web.de", "a@outlook.com", "a@proton.me", "a@mytest.com", "a@example.si"];

test("reserved and placeholder domains are fake, also as subdomains and in capitals", () => {
  for (const e of ["login-monitor@example.com", "a@Example.ORG", "a@mail.example.net", "a@example.test", "a@shop.invalid", "a@localhost", "a@pc.local", "a@test.com", "a@example.com.", "a@", "nobody"]) {
    assert.equal(isFakeEmail(e), true, e);
  }
});

test("real providers pass both lists", () => {
  for (const e of real) {
    assert.equal(isFakeEmail(e), false, e);
    assert.equal(domainIn(emailDomain(e), disposable), false, e);
  }
});

test("throw-away mailboxes are on the list, also as subdomains", () => {
  for (const d of ["mailinator.com", "yopmail.com", "inbox.mailinator.com"]) assert.equal(domainIn(d, disposable), true, d);
});

const fail = (code: string) => async () => { throw Object.assign(new Error(code), { code }); };
/** Answers for x.si; gmail.com (the control lookup) has an MX unless `works` is false. */
const dns = (r: Partial<MailResolver>, works = true): MailResolver => {
  const mx = r.resolveMx ?? fail("ENODATA");
  return { resolve4: fail("ENODATA"), resolve6: fail("ENODATA"), ...r, resolveMx: (d) => (d !== "gmail.com" ? mx(d) : works ? Promise.resolve([{ exchange: "mx.google.com" }]) : fail("ENOTFOUND")()) };
};

test("a domain accepts mail with an MX or, without one, an address record", async () => {
  assert.equal(await acceptsMail("x.si", dns({ resolveMx: async () => [{ exchange: "mx.x.si" }] })), true);
  assert.equal(await acceptsMail("x.si", dns({ resolve4: async () => ["192.0.2.1"] })), true);
  assert.equal(await acceptsMail("x.si", dns({ resolve6: async () => ["2001:db8::1"] })), true);
});

test("no records, an unknown domain and a null MX mean no mail", async () => {
  assert.equal(await acceptsMail("x.si", dns({})), false);
  assert.equal(await acceptsMail("x.si", dns({ resolveMx: fail("ENOTFOUND"), resolve4: fail("ENOTFOUND"), resolve6: fail("ENOTFOUND") })), false);
  assert.equal(await acceptsMail("x.si", dns({ resolveMx: async () => [{ exchange: "" }] })), false);
});

test("a DNS outage never refuses an address", async () => {
  assert.equal(await acceptsMail("x.si", dns({ resolveMx: fail("ETIMEOUT") })), true);
  assert.equal(await acceptsMail("x.si", dns({ resolve4: fail("ESERVFAIL") })), true);
  assert.equal(await acceptsMail("x.si", dns({}, false)), true, "resolver says not even gmail.com exists");
});
