"use client";

import { useId, useState, useSyncExternalStore } from "react";
import type { Locale } from "@/i18n/config";
import { shopCopy } from "@/content/shop";
import { storefront } from "@/content/shop/storefront.ts";
import { isPlausibleEmail } from "@/lib/gift";
import { browserContext, NEWSLETTER_CONSENT_VERSION, postEmailSignup } from "@/lib/emailSignup";

const subscribeNever = () => () => {};

/**
 * "Tell me when the plush Curio is available" (David 2026-12-07, to measure interest before it is made): e-mail +
 * the same consent sentence as the kit sample (consent version 2026-11) → POST /api/email-signups with
 * `source: curio_plush`, `section: shop`. Nothing is stored in the browser.
 */
export function PlushWaitlist({ locale }: { locale: Locale }) {
  const s = storefront[locale].plush;
  const c = shopCopy[locale].sample;
  const emailId = useId();
  const consentId = useId();
  const mounted = useSyncExternalStore(subscribeNever, () => true, () => false);
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [pending, setPending] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!isPlausibleEmail(email)) return setProblem(c.invalidEmail);
    if (!consent) return setProblem(c.consentRequired);
    setProblem(null);
    setPending(true);
    const r = await postEmailSignup(
      { email: email.trim(), purpose: "newsletter", source: "curio_plush", section: "shop", locale, consentVersion: NEWSLETTER_CONSENT_VERSION, honeypot },
      browserContext(),
    ).catch(() => "error" as const);
    setPending(false);
    // "proto" = not on petprep.si (local preview): nothing was sent, show the thank-you anyway.
    if (r === "ok" || r === "proto") setDone(true);
    else setProblem(r === "email" ? c.invalidEmail : c.error);
  }

  if (done) return <p role="status" className="text-[17px] font-semibold">{s.done}</p>;
  return (
    <form method="post" onSubmit={submit} noValidate className="flex flex-col gap-3">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor={emailId} className="sr-only">{c.emailLabel}</label>
        <input
          id={emailId}
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder={c.emailLabel}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="min-h-12 flex-1 rounded-[12px] border border-line bg-white px-4 text-[16px] outline-none focus:border-graphite"
        />
        <button type="submit" disabled={pending || !mounted} aria-busy={pending} className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-60">
          {pending ? c.pending : s.button}
        </button>
      </div>
      <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} className="absolute -left-[9999px] h-px w-px opacity-0" />
      <label htmlFor={consentId} className="flex items-start gap-3 text-[14px] leading-relaxed text-muted">
        <input id={consentId} type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-graphite" />
        <span>{c.consent}</span>
      </label>
      <p role="alert" className={problem ? "text-sm text-danger" : "sr-only"}>{problem ?? ""}</p>
    </form>
  );
}
