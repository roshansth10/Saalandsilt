"use client";

import React, { useMemo, useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

interface ScrollCharProps {
  char: string;
  index: number;
  totalChars: number;
  scrollYProgress: MotionValue<number>;
}

/**
 * Skiper UI #31 Text Scroll adapted for Newsreader editorial statement.
 */
function ScrollChar({
  char,
  index,
  totalChars,
  scrollYProgress,
}: ScrollCharProps) {
  const center = (totalChars - 1) / 2;
  const dist = index - center;

  const x = useTransform(
    scrollYProgress,
    [0.1, 0.54],
    [Math.max(-30, Math.min(30, dist * 1.2)), 0],
  );
  const rotateX = useTransform(
    scrollYProgress,
    [0.1, 0.54],
    [Math.max(-42, Math.min(42, dist * 1.8)), 0],
  );
  const scale = useTransform(scrollYProgress, [0.1, 0.54], [0.88, 1]);
  const opacity = useTransform(scrollYProgress, [0.08, 0.48], [0.22, 1]);

  return (
    <motion.span
      className="inline-block will-change-transform"
      style={{
        x,
        rotateX,
        scale,
        opacity,
        transformOrigin: "center center",
      }}
    >
      {char}
    </motion.span>
  );
}

interface TextScrollProps {
  text: string;
  eyebrow?: string;
  className?: string;
}

export function TextScroll({ text, eyebrow, className }: TextScrollProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const words = useMemo(() => text.split(" "), [text]);
  const totalChars = useMemo(
    () => words.reduce((acc, w) => acc + w.length, 0),
    [words],
  );

  if (prefersReducedMotion) {
    return (
      <div className={cn("mx-auto max-w-4xl px-5 py-24 text-center", className)}>
        {eyebrow ? (
          <p className="mb-4 font-sans text-xs font-medium tracking-[0.06em] text-[#A85F43]">
            {eyebrow}
          </p>
        ) : null}
        <p className="font-display text-3xl font-normal leading-[1.15] tracking-[-0.02em] text-[#203B30] sm:text-5xl">
          {text}
        </p>
      </div>
    );
  }

  let runningIndex = 0;

  return (
    <div ref={containerRef} className="relative min-h-[105vh] py-12 md:min-h-[120vh]">
      <div className="sticky top-0 flex min-h-[78vh] flex-col items-center justify-center px-5 lg:px-10">
        {eyebrow ? (
          <p className="mb-6 font-sans text-xs font-medium tracking-[0.06em] text-[#A85F43]">
            {eyebrow}
          </p>
        ) : null}
        <div
          className={cn("mx-auto max-w-5xl text-center", className)}
          style={{ perspective: "900px" }}
          aria-label={text}
        >
          <span className="sr-only">{text}</span>
          <p
            aria-hidden="true"
            className="font-display text-[clamp(2.2rem,4.6vw,4.5rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#203B30]"
          >
            {words.map((word, wIdx) => {
              const chars = Array.from(word);
              return (
                <span
                  key={`${word}-${wIdx}`}
                  className="inline-block whitespace-nowrap"
                >
                  {chars.map((char, cIdx) => {
                    const idx = runningIndex++;
                    return (
                      <ScrollChar
                        key={`${char}-${cIdx}`}
                        char={char}
                        index={idx}
                        totalChars={totalChars}
                        scrollYProgress={scrollYProgress}
                      />
                    );
                  })}
                  {wIdx < words.length - 1 ? <span>&nbsp;</span> : null}
                </span>
              );
            })}
          </p>
        </div>
      </div>
    </div>
  );
}
