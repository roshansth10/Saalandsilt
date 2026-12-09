"use client";

import React from "react";
import { GALLERY_PHOTOS } from "@/data/retreat";
import { LineReveal } from "@/components/animations/LineReveal";
import { LiquidButton } from "@/components/animations/LiquidButton";
import { OliverParallax } from "@/components/gallery/OliverParallax";
import { EditorialEyebrow } from "@/components/ui/FieldGraphics";

export function Gallery() {
  return (
    <section className="bg-[#182A23] pt-24 text-[#F1EBDD] md:pt-32">
      <div className="mx-auto max-w-7xl px-5 pb-12 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <EditorialEyebrow tone="chalk">Visual archive</EditorialEyebrow>
            <LineReveal
              as="h2"
              lines={["Chitwan, seen without", "haste or staging."]}
              className="mt-3 max-w-2xl font-display text-[clamp(2.2rem,4.2vw,4.5rem)] font-normal leading-[1.04] tracking-[-0.025em] text-[#F1EBDD]"
            />
          </div>
          <div className="flex flex-col items-start gap-4 lg:items-end">
            <p className="max-w-sm text-[15px] leading-relaxed text-[#F1EBDD]/75 lg:text-right">
              Open-license documentary photography from across the Rapti, Narayani,
              Beeshazar Taal, and surrounding Tharu settlements.
            </p>
            <LiquidButton href="/gallery" variant="outline-chalk" size="md" withArrow>
              Open full gallery
            </LiquidButton>
          </div>
        </div>
      </div>

      <OliverParallax photos={GALLERY_PHOTOS} />
    </section>
  );
}
