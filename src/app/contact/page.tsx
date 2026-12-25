"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { useT } from "@/lib/i18n";
import { ui } from "@/i18n/ui";
import { Hero, Row, Rows } from "@/components/blocks";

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

  const big = "block break-words text-[1.25rem] sm:text-[1.375rem] font-bold leading-snug text-ink transition-colors duration-200 hover:text-accent md:text-[1.625rem]";

  return (
    <>
      <Hero size="lg">{t(ui.contact.title)}</Hero>

      <Rows>
        <Row label={t(ui.contact.label)}>
          <p>{t(ui.contact.intro)}</p>
        </Row>

        <Row label={t(ui.contact.email)} line>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <a href={`mailto:${EMAIL}`} className={big}>
              {EMAIL}
            </a>
            <button type="button" onClick={copy} className="btn btn-line py-2 text-[0.875rem]" aria-live="polite">
              {copied ? <Check aria-hidden className="h-4 w-4" strokeWidth={2.5} /> : <Copy aria-hidden className="h-4 w-4" strokeWidth={2} />}
              {copied ? t(ui.contact.copied) : t(ui.contact.copy)}
            </button>
          </div>
        </Row>

        <Row label={t(ui.contact.phone)}>
          <a href="tel:+14386301061" className={big}>
            438 630-1061
          </a>
        </Row>

        <Row label={t(ui.contact.linkedin)}>
          <a href="https://linkedin.com/in/hamza-benmessaoud" target="_blank" rel="noreferrer noopener" className={big}>
            linkedin.com/in/<wbr /><span className="whitespace-nowrap">hamza-benmessaoud</span>
          </a>
        </Row>

        <Row label={t(ui.contact.where)}>
          <p>{t(ui.contact.location)}</p>
        </Row>
      </Rows>
    </>
  );
}
