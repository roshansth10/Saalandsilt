"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface LineRevealProps {
  lines: readonly string[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  lineClassName?: string;
  immediate?: boolean;
}

/**
 * Animation A — Cinematic Masked Line Reveals:
 * Lines emerge vertically from overflow-hidden clipping masks with subtle stagger
 * and natural easing.
 */
export function LineReveal({
  lines,
  as: Tag = "h2",
  className,
  lineClassName,
  immediate = false,
}: LineRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const targets = el.querySelectorAll(".line-reveal-inner");
      if (!targets.length) return;

      if (immediate) {
        gsap.fromTo(
          targets,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.1,
            ease: "power3.out",
          },
        );
      } else {
        gsap.fromTo(
          targets,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              once: true,
            },
          },
        );
      }
    }, el);

    return () => ctx.revert();
  }, [prefersReducedMotion, immediate]);

  return (
    <div ref={containerRef}>
      <Tag className={cn(className)}>
        {lines.map((line, idx) => (
          <span key={idx} className="block overflow-hidden">
            <span className={cn("line-reveal-inner block will-change-transform", lineClassName)}>
              {line}
            </span>
          </span>
        ))}
      </Tag>
    </div>
  );
}
