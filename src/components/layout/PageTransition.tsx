"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { PageTransition as OfficialPageTransition } from "@/components/animate-ui/components/page-transition";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

/**
 * Integrates Animate UI's official PageTransition (wipe effect) on ViewTransition-
 * capable React 19.3+ browsers, with a smooth Motion fallback for unsupported
 * browsers and reduced-motion preferences.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [supportsViewTransition, setSupportsViewTransition] = useState(false);

  useEffect(() => {
    setSupportsViewTransition(
      typeof document !== "undefined" &&
        "startViewTransition" in document &&
        !prefersReducedMotion,
    );
  }, [prefersReducedMotion]);

  if (supportsViewTransition) {
    return (
      <OfficialPageTransition
        effect="wipe"
        pageKey={pathname}
        className="min-h-screen"
      >
        {children}
      </OfficialPageTransition>
    );
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={prefersReducedMotion ? false : { opacity: 0.9, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={prefersReducedMotion ? undefined : { opacity: 0.92 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="min-h-screen"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
