"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export type ImageRevealDirection = "up" | "left" | "right" | "inset";

interface ImageRevealProps {
  children: React.ReactNode;
  direction?: ImageRevealDirection;
  className?: string;
  delay?: number;
}

const CLIP_FROM: Record<ImageRevealDirection, string> = {
  up: "inset(14% 0% 0% 0%)",
  left: "inset(0% 16% 0% 0%)",
  right: "inset(0% 0% 0% 16%)",
  inset: "inset(8% 8% 8% 8%)",
};

/**
 * Animation C — Varied GSAP Image Reveal System:
 * Combines directional clip-path reveal, controlled opacity, slight vertical travel,
 * and subtle image scale-down to 1.
 */
export function ImageReveal({
  children,
  direction = "up",
  className,
  delay = 0,
}: ImageRevealProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const media = el.querySelector("img");
      gsap.fromTo(
        el,
        {
          clipPath: CLIP_FROM[direction],
          opacity: 0.25,
          y: direction === "up" ? 22 : 10,
        },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          y: 0,
          duration: 1.0,
          delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        },
      );

      if (media) {
        gsap.fromTo(
          media,
          { scale: 1.07 },
          {
            scale: 1,
            duration: 1.15,
            delay,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          },
        );
      }
    }, el);

    return () => ctx.revert();
  }, [direction, delay, prefersReducedMotion]);

  return (
    <div ref={wrapperRef} className={cn("overflow-hidden will-change-[clip-path,transform]", className)}>
      {children}
    </div>
  );
}
