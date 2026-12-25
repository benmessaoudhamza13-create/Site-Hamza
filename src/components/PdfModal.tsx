"use client";

import { useEffect, useRef, useState } from "react";
import { X, Download, ExternalLink, Printer, Link2, Check } from "lucide-react";
import { useT } from "@/lib/i18n";
import { ui } from "@/i18n/ui";

export default function PdfModal({
  open,
  onClose,
  src,
  title,
  toolbar,
}: {
  open: boolean;
  onClose: () => void;
  src: string;
  title: string;
  /** Contenu optionnel à gauche de la barre (ex. bascule FR/EN). */
  toolbar?: React.ReactNode;
}) {
  const t = useT();
  const frame = useRef<HTMLIFrameElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  // Masque la barre du lecteur PDF intégré (Chrome, Edge).
  const viewerSrc = `${src}#toolbar=0&navpanes=0&view=FitH`;

  const print = () => {
    try {
      const w = frame.current?.contentWindow;
      if (w) {
        w.focus();
        w.print();
        return;
      }
    } catch {}
    window.open(src, "_blank", "noopener");
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(new URL(src, window.location.origin).toString());
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  return (
    <div
      className="opening fixed inset-0 z-50 flex items-center justify-center bg-[rgba(23,33,28,0.62)] p-2 md:p-8"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="flex h-[94vh] w-full max-w-3xl flex-col overflow-hidden bg-surface shadow-[0_30px_80px_rgba(23,33,28,0.35)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-rule px-3 py-2 md:px-4">
          <div className="flex min-w-0 items-center gap-3">
            {toolbar}
            <p className="serif truncate text-base font-[560]">{title}</p>
          </div>
          <div className="flex shrink-0 items-center">
            <a href={src} download className="icon-btn" title={t(ui.pdf.download)} aria-label={t(ui.pdf.download)}>
              <Download size={17} strokeWidth={1.6} />
            </a>
            <button type="button" onClick={print} className="icon-btn hidden sm:inline-flex" title={t(ui.pdf.print)} aria-label={t(ui.pdf.print)}>
              <Printer size={17} strokeWidth={1.6} />
            </button>
            <button
              type="button"
              onClick={copyLink}
              className="icon-btn"
              title={copied ? t(ui.pdf.copied) : t(ui.pdf.share)}
              aria-label={copied ? t(ui.pdf.copied) : t(ui.pdf.share)}
            >
              {copied ? <Check size={17} strokeWidth={1.8} className="text-green" /> : <Link2 size={17} strokeWidth={1.6} />}
            </button>
            <a href={src} target="_blank" rel="noreferrer" className="icon-btn" title={t(ui.pdf.newTab)} aria-label={t(ui.pdf.newTab)}>
              <ExternalLink size={17} strokeWidth={1.6} />
            </a>
            <span aria-hidden className="mx-1 h-5 w-px bg-rule" />
            <button ref={closeBtn} type="button" onClick={onClose} className="icon-btn" aria-label={t(ui.pdf.close)}>
              <X size={18} strokeWidth={1.6} />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-paper-deep p-1.5 md:p-3">
          <iframe ref={frame} src={viewerSrc} title={title} className="h-full w-full bg-white" />
        </div>

        <p className="meta flex items-center justify-center gap-3 border-t border-rule px-4 py-2">
          <span>{t(ui.pdf.notShown)}</span>
          <a href={src} target="_blank" rel="noreferrer" className="link">
            {t(ui.pdf.newTab)}
          </a>
        </p>
      </div>
    </div>
  );
}
