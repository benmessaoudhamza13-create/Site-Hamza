"use client";

import { MotionConfig } from "motion/react";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LangProvider } from "@/lib/i18n";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LangProvider>
      {/* Respecte le réglage « réduire les animations » du système */}
      <MotionConfig reducedMotion="user">
        <TooltipProvider delayDuration={0}>{children}</TooltipProvider>
      </MotionConfig>
    </LangProvider>
  );
}
