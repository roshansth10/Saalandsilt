"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LANDSCAPE_CONTRASTS } from "@/data/retreat";
import { EditorialEyebrow } from "@/components/ui/FieldGraphics";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

/**
 * Animation B — Pinned Landscape Scroll Story:
 * Pinned on desktop (~220vh scroll runway) to crossfade cleanly between Chitwan's
 * three core environments: Sal Forest, River and Wetlands, and Open Grassland.
 * Adapts to a clean interactive stack on mobile/tablet (< lg).
 */
export function LandscapeStory() {
  const desktopSectionRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = desktopSectionRef.current;
    if (!el || prefersReducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const trigger = ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "+=1400",
        pin: true,
        scrub: 0.4,
        onUpdate: (self) => {
          const p = self.progress;
          if (p < 0.34) setActiveIndex(0);
          else if (p < 0.68) setActiveIndex(1);
          else setActiveIndex(2);
        },
      });

      return () => trigger.kill();
    });

    return () => mm.revert();
  }, [prefersReducedMotion]);

  const active = LANDSCAPE_CONTRASTS[activeIndex];

  return (
    <section className="bg-[#182A23] text-[#F1EBDD]">
      {/* Desktop Pinned Experience */}
      <div
        ref={desktopSectionRef}
        className="hidden min-h-screen items-center py-20 lg:flex"
      >
        <div className="mx-auto grid w-full max-w-7xl grid-cols-[0.85fr_1.15fr] items-center gap-16 px-8">
          {/* Left Story Column */}
          <div>
            <EditorialEyebrow tone="chalk">Three Chitwan habitats</EditorialEyebrow>

            {/* Environment Tabs / Progress */}
            <div className="mt-6 flex items-center gap-6 border-b border-[#F1EBDD]/15 pb-4">
              {LANDSCAPE_CONTRASTS.map((env, idx) => (
                <button
                  key={env.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "cursor-pointer text-left text-sm font-medium transition-colors",
                    idx === activeIndex
                      ? "text-[#F1EBDD]"
                      : "text-[#F1EBDD]/45 hover:text-[#F1EBDD]/80",
                  )}
                >
                  {env.title}
                </button>
              ))}
            </div>

            <div className="mt-8 min-h-[260px]">
              <p className="font-display text-lg italic text-[#A3A56F]">
                {active.latin}
              </p>
              <h2 className="mt-2 font-display text-[clamp(2.4rem,4.2vw,4.6rem)] font-normal leading-[1.03] tracking-[-0.025em] text-[#F1EBDD]">
                {active.title}
              </h2>
              <p className="mt-5 text-[17px] leading-[1.65] text-[#F1EBDD]/84">
                {active.summary}
              </p>
              <p className="mt-6 text-sm text-[#F1EBDD]/65">{active.ecologyNote}</p>
            </div>

            {/* Subtle Progress Bar */}
            <div className="mt-8 flex items-center gap-4">
              <div className="h-[2px] flex-1 bg-[#F1EBDD]/15">
                <div
                  className="h-full bg-[#A85F43] transition-all duration-500"
                  style={{
                    width: `${((activeIndex + 1) / LANDSCAPE_CONTRASTS.length) * 100}%`,
                  }}
                />
              </div>
              <span className="text-sm text-[#F1EBDD]/70">
                {activeIndex + 1} of {LANDSCAPE_CONTRASTS.length}
              </span>
            </div>
          </div>

          {/* Right Masked Crossfading Landscape Stage */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[#203B30]">
            {LANDSCAPE_CONTRASTS.map((env, idx) => {
              const isVisible = idx === activeIndex;
              return (
                <div
                  key={env.id}
                  className="absolute inset-0 transition-all duration-700 ease-out"
                  style={{
                    opacity: isVisible ? 1 : 0,
                    clipPath: isVisible
                      ? "inset(0% 0% 0% 0%)"
                      : "inset(6% 0% 6% 0%)",
                    transform: isVisible ? "scale(1)" : "scale(1.04)",
                  }}
                >
                  <Image
                    src={env.image}
                    alt={env.alt}
                    fill
                    sizes="55vw"
                    className="object-cover"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tablet & Mobile Non-Pinned Sequence */}
      <div className="mx-auto max-w-4xl px-5 py-20 lg:hidden">
        <EditorialEyebrow tone="chalk">Three Chitwan habitats</EditorialEyebrow>
        <div className="mt-8 space-y-16">
          {LANDSCAPE_CONTRASTS.map((env) => (
            <article key={env.id}>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px]">
                <Image
                  src={env.image}
                  alt={env.alt}
                  fill
                  sizes="94vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-4 font-display text-base italic text-[#A3A56F]">
                {env.latin}
              </p>
              <h2 className="mt-1 font-display text-3xl font-normal tracking-[-0.02em] text-[#F1EBDD]">
                {env.title}
              </h2>
              <p className="mt-3 text-base leading-[1.65] text-[#F1EBDD]/84">
                {env.summary}
              </p>
              <p className="mt-3 text-sm text-[#F1EBDD]/65">{env.ecologyNote}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
