"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { useT } from "@/lib/i18n";
import { ui } from "@/i18n/ui";

const EMAIL = "hamza.ben-messaoud@hec.ca";

export default function ContactPage() {
  const t = useT();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const rows = [
    {
      label: t(ui.contact.email),
      value: (
        <a href={`mailto:${EMAIL}`} className="hover:text-green break-all">
          {EMAIL}
        </a>
      ),
      extra: (
        <button type="button" onClick={copy} className="btn btn-plain py-2 text-[0.875rem]" aria-live="polite">
          {copied ? <Check size={15} strokeWidth={1.8} aria-hidden className="text-green" /> : <Copy size={15} strokeWidth={1.6} aria-hidden />}
          {copied ? t(ui.contact.copied) : t(ui.contact.copy)}
        </button>
      ),
    },
    {
      label: t(ui.contact.phone),
      value: (
        <a href="tel:+14386301061" className="num hover:text-green">
          438 630-1061
        </a>
      ),
    },
    {
      label: t(ui.contact.linkedin),
      value: (
        <a href="https://linkedin.com/in/hamza-benmessaoud" target="_blank" rel="noreferrer" className="hover:text-green break-all">
          linkedin.com/in/hamza-benmessaoud
        </a>
      ),
    },
  ];

  return (
    <div className="mx-auto w-full max-w-6xl px-5 pt-14 sm:px-8 md:pt-20">
      <header className="max-w-3xl">
        <h1 className="h1">{t(ui.contact.title)}</h1>
        <p className="lead mt-5">{t(ui.contact.intro)}</p>
      </header>

      <dl className="mt-14 max-w-4xl border-t-2 border-ink">
        {rows.map((r) => (
          <div
            key={r.label}
            className="grid items-baseline gap-x-8 gap-y-2 border-b border-rule py-6 sm:grid-cols-[8rem_1fr_auto]"
          >
            <dt className="small">{r.label}</dt>
            <dd className="serif text-[1.5rem] leading-tight tracking-[-0.01em] transition-colors duration-150 md:text-[1.75rem]">
              {r.value}
            </dd>
            {r.extra ? <dd>{r.extra}</dd> : null}
          </div>
        ))}
      </dl>
      <p className="small mt-6">{t(ui.contact.location)}</p>
    </div>
  );
}
