"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DAY_IN_THE_TERAI } from "@/data/retreat";
import { EditorialEyebrow } from "@/components/ui/FieldGraphics";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

/**
 * Animation D — Pinned 4-Stage Day in the Terai:
 * Smoothly crossfades across First Light, Morning, Golden Hour, and After Dark
 * as the visitor scrolls, with independent readable Newsreader typography over a
 * protective atmospheric gradient.
 */
export function DayInTheTerai() {
  const desktopPinRef = useRef<HTMLDivElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = desktopPinRef.current;
    if (!el || prefersReducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const trigger = ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "+=1650",
        pin: true,
        scrub: 0.4,
        onUpdate: (self) => {
          const idx = Math.min(
            DAY_IN_THE_TERAI.length - 1,
            Math.floor(self.progress * DAY_IN_THE_TERAI.length),
          );
          setActiveIdx(idx);
        },
      });

      return () => trigger.kill();
    });

    return () => mm.revert();
  }, [prefersReducedMotion]);

  const active = DAY_IN_THE_TERAI[activeIdx];

  return (
    <section
      style={{ backgroundColor: active.bgHex }}
      className="relative text-[#F1EBDD] transition-colors duration-700 ease-out"
    >
      {/* Desktop Compact Pinned Full-Bleed Crossfade */}
      <div
        ref={desktopPinRef}
        className="relative hidden min-h-screen w-full overflow-hidden lg:flex lg:items-end"
      >
        {/* Crossfading Background Photographs */}
        {DAY_IN_THE_TERAI.map((chapter, idx) => (
          <div
            key={chapter.id}
            className="absolute inset-0 transition-opacity duration-700 ease-out"
            style={{ opacity: idx === activeIdx ? 1 : 0 }}
          >
            <Image
              src={chapter.image}
              alt={chapter.alt}
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        ))}

        {/* Protective Editorial Scrim so white Newsreader copy always stays legible */}
        <div
          className="absolute inset-0 transition-colors duration-700"
          style={{
            background: `linear-gradient(180deg, ${active.bgHex}55 0%, ${active.bgHex}45 45%, ${active.bgHex}EB 100%)`,
          }}
        />

        {/* Independent Foreground Typography */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-8 pb-16 pt-28">
          <div className="mb-10 flex items-center gap-8 border-b border-[#F1EBDD]/20 pb-4">
            {DAY_IN_THE_TERAI.map((chapter, idx) => (
              <button
                key={chapter.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={cn(
                  "cursor-pointer text-left text-sm font-medium transition-colors",
                  idx === activeIdx
                    ? "text-[#F1EBDD]"
                    : "text-[#F1EBDD]/50 hover:text-[#F1EBDD]/85",
                )}
              >
                <span className="mr-2 opacity-70">{chapter.time}</span>
                <span>{chapter.phase}</span>
              </button>
            ))}
          </div>

          <div className="grid items-end gap-12 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <EditorialEyebrow tone="chalk">
                A day in the Terai · {active.phase}
              </EditorialEyebrow>
              <h2 className="mt-3 font-display text-[clamp(2.4rem,4.5vw,4.9rem)] font-normal leading-[1.03] tracking-[-0.025em] text-[#F1EBDD]">
                {active.headline}
              </h2>
            </div>

            <p className="max-w-md text-[17px] leading-[1.65] text-[#F1EBDD]/90">
              {active.narrative}
            </p>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Clean Interactive Story */}
      <div className="mx-auto max-w-3xl px-5 py-20 lg:hidden">
        <EditorialEyebrow tone="chalk">A day in the Terai</EditorialEyebrow>
        <div className="mt-5 flex flex-wrap gap-2">
          {DAY_IN_THE_TERAI.map((chapter, idx) => (
            <button
              key={chapter.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={cn(
                "cursor-pointer rounded-[2px] border px-3.5 py-2 text-xs font-medium transition-colors",
                idx === activeIdx
                  ? "border-[#F1EBDD] bg-[#F1EBDD] text-[#203B30]"
                  : "border-[#F1EBDD]/25 text-[#F1EBDD]/80",
              )}
            >
              {chapter.phase}
            </button>
          ))}
        </div>

        <div className="relative mt-6 aspect-[4/3] w-full overflow-hidden rounded-[2px]">
          <Image
            src={active.image}
            alt={active.alt}
            fill
            sizes="94vw"
            className="object-cover"
          />
        </div>
        <p className="mt-4 text-sm text-[#F1EBDD]/70">
          {active.time} · {active.phase}
        </p>
        <h2 className="mt-1 font-display text-3xl font-normal text-[#F1EBDD]">
          {active.headline}
        </h2>
        <p className="mt-3 text-base leading-[1.65] text-[#F1EBDD]/85">
          {active.narrative}
        </p>
      </div>
    </section>
  );
}
