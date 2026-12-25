"use client";

import { useState } from "react";
import { FileText } from "lucide-react";
import PdfModal from "@/components/PdfModal";
import { useLang, useT, type Lang } from "@/lib/i18n";
import { ui } from "@/i18n/ui";

const CV_PATHS: Record<Lang, string> = {
  fr: "/documents/Hamza_CV_FR.pdf",
  en: "/documents/Hamza_CV_EN.pdf",
};

/** Bouton « Mon CV » : ouvre la visionneuse, avec bascule FR / EN. */
export default function CvButton({ className = "btn btn-plain" }: { className?: string }) {
  const t = useT();
  const { lang } = useLang();
  const [open, setOpen] = useState(false);
  const [cvLang, setCvLang] = useState<Lang>(lang);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setCvLang(lang);
          setOpen(true);
        }}
        className={className}
      >
        <FileText size={15} strokeWidth={1.6} aria-hidden />
        {t(ui.parcours.cv)}
      </button>
      <PdfModal
        open={open}
        onClose={() => setOpen(false)}
        src={CV_PATHS[cvLang]}
        title={`${t(ui.parcours.cv)} (${cvLang.toUpperCase()})`}
        toolbar={
          <div role="group" aria-label="Langue du CV" className="flex shrink-0 border border-rule text-[0.8125rem]">
            {(["fr", "en"] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setCvLang(l)}
                aria-pressed={cvLang === l}
                className={`px-2.5 py-1 font-medium transition-colors duration-150 ${
                  cvLang === l ? "bg-ink text-paper" : "text-ink-2 hover:text-ink"
                }`}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        }
      />
    </>
  );
}
