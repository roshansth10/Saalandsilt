"use client";

import React, { useState } from "react";
import Image from "next/image";
import { EXPERIENCES_LIST } from "@/data/retreat";
import { SoftBlurText } from "@/components/animations/SoftBlurText";
import { LiquidButton } from "@/components/animations/LiquidButton";
import { EditorialEyebrow } from "@/components/ui/FieldGraphics";
import { cn } from "@/lib/utils";

export function Experiences() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = EXPERIENCES_LIST[activeIdx];

  return (
    <section className="bg-[#203B30] py-24 text-[#F1EBDD] md:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#F1EBDD]/14 pb-10 lg:flex-row lg:items-end">
          <div>
            <EditorialEyebrow tone="chalk">Out in the reserve</EditorialEyebrow>
            <SoftBlurText
              as="h2"
              text="Let nature set the pace."
              className="mt-3 font-display text-[clamp(2.3rem,4.4vw,4.8rem)] font-normal leading-[1.03] tracking-[-0.025em] text-[#F1EBDD]"
            />
          </div>
          <LiquidButton href="/experiences" variant="terracotta" size="md" withArrow>
            Explore all experiences
          </LiquidButton>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-14">
          <div className="divide-y divide-[#F1EBDD]/12 border-y border-[#F1EBDD]/12">
            {EXPERIENCES_LIST.map((exp, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={exp.id}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  className={cn(
                    "flex w-full cursor-pointer items-baseline justify-between gap-4 py-5 text-left transition-colors",
                    active ? "text-[#F1EBDD]" : "text-[#F1EBDD]/55 hover:text-[#F1EBDD]/90",
                  )}
                >
                  <div>
                    <h3 className="font-display text-2xl font-normal tracking-[-0.015em] sm:text-3xl">
                      {exp.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#F1EBDD]/68">{exp.subtitle}</p>
                  </div>
                  <span
                    className={cn(
                      "text-sm transition-opacity",
                      active ? "opacity-100 text-[#A85F43]" : "opacity-0",
                    )}
                  >
                    →
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:sticky lg:top-24">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[#182A23]">
              {EXPERIENCES_LIST.map((exp, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <div
                    key={exp.id}
                    aria-hidden={!isActive}
                    className={cn(
                      "absolute inset-0 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      isActive
                        ? "z-10 scale-100 opacity-100"
                        : "pointer-events-none z-0 scale-[1.03] opacity-0",
                    )}
                  >
                    <Image
                      src={exp.image}
                      alt={exp.alt}
                      fill
                      loading="eager"
                      sizes="(max-width: 1024px) 94vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                );
              })}
            </div>
            <div className="mt-5 space-y-2">
              <p className="text-[16px] leading-[1.65] text-[#F1EBDD]/88">
                {current.description}
              </p>
              <p className="text-sm text-[#A3A56F]">{current.ethicsNote}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
