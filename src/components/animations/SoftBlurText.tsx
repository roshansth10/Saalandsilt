"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";
import "@/components/animata/text/soft-blur-in";

interface SoftBlurTextProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  delayMs?: number;
  staggerMs?: number;
  durationMs?: number;
}

/**
 * Editorial viewport-triggered adaptation of Animata's Soft Blur In specification:
 * characters softly emerge from blur (12px -> 0px) with slight upward travel (9px -> 0px)
 * and sequential stagger on viewport entry without repeating excessively on scroll.
 */
export function SoftBlurText({
  text,
  as: Tag = "h2",
  className,
  delayMs = 0,
  staggerMs = 12,
  durationMs = 520,
}: SoftBlurTextProps) {
  const ref = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [revealed, setRevealed] = useState(false);

  const words = useMemo(() => text.split(" "), [text]);

  useEffect(() => {
    if (prefersReducedMotion) {
      setRevealed(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.16, rootMargin: "0px 0px -6% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  let charCounter = 0;

  return (
    <Tag
      ref={ref as React.RefObject<never>}
      className={cn(className)}
      aria-label={text}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, wordIdx) => {
          const chars = Array.from(word);
          return (
            <span key={`${word}-${wordIdx}`} className="inline-block whitespace-nowrap">
              {chars.map((char, charIdx) => {
                const idx = charCounter++;
                const stepDelay = Math.min(idx * staggerMs, 360) + delayMs;
                return (
                  <span
                    key={`${char}-${charIdx}`}
                    className="inline-block will-change-[transform,opacity,filter]"
                    style={
                      prefersReducedMotion
                        ? undefined
                        : {
                            opacity: revealed ? 1 : 0,
                            transform: revealed ? "translate3d(0, 0, 0)" : "translate3d(0, 10px, 0)",
                            filter: revealed ? "blur(0px)" : "blur(10px)",
                            transitionProperty: "opacity, transform, filter",
                            transitionDuration: `${durationMs}ms`,
                            transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                            transitionDelay: `${stepDelay}ms`,
                          }
                    }
                  >
                    {char}
                  </span>
                );
              })}
              {wordIdx < words.length - 1 ? <span>&nbsp;</span> : null}
            </span>
          );
        })}
      </span>
    </Tag>
  );
}
