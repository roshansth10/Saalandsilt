"use client";

import React from "react";
import Image from "next/image";
import { THARU_HERITAGE_PLATES } from "@/data/retreat";
import { LineReveal } from "@/components/animations/LineReveal";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { EditorialEyebrow } from "@/components/ui/FieldGraphics";

/**
 * Asymmetrical editorial spread celebrating Tharu mud-plaster architecture and Mokha clay reliefs.
 */
export function TharuHeritage() {
  const [primary, windowPlate, motifPlate] = THARU_HERITAGE_PLATES;

  return (
    <section className="bg-[#EFE6D5] py-24 text-[#203B30] md:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <EditorialEyebrow>Tharu Heritage</EditorialEyebrow>
            <LineReveal
              as="h2"
              lines={["Rooted in the land,", "shaped by generations."]}
              className="mt-3 font-display text-[clamp(2.3rem,4.4vw,4.8rem)] font-normal leading-[1.03] tracking-[-0.025em] text-[#203B30]"
            />
          </div>
          <p className="text-[17px] leading-[1.65] text-[#203B30]/82">
            Before Chitwan became a national park, Tharu and Kumal communities crafted
            breathable homes from river clay, rice husk, and bamboo—adorned with hand-sculpted{" "}
            <span className="font-display italic text-[#A85F43]">mokha</span> reliefs.
          </p>
        </div>

        {/* Asymmetrical 12-Column Editorial Spread */}
        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Large Left Primary Plate (7 cols) */}
          <div className="lg:col-span-7">
            <ImageReveal
              direction="left"
              className="relative aspect-[4/3] w-full rounded-[2px] bg-[#DFD5C0]"
            >
              <Image
                src={primary.image}
                alt={primary.alt}
                fill
                sizes="(max-width: 1024px) 94vw, 56vw"
                className="object-cover"
              />
            </ImageReveal>
            <h3 className="mt-5 font-display text-2xl font-normal text-[#203B30]">
              {primary.title}
            </h3>
            <p className="mt-2 max-w-xl text-[15px] leading-[1.65] text-[#545D53]">
              {primary.detail}
            </p>
          </div>

          {/* Right Offset Dual Study (5 cols) */}
          <div className="space-y-12 lg:col-span-5 lg:pt-12">
            <div>
              <ImageReveal
                direction="up"
                delay={0.08}
                className="relative aspect-[4/3] w-full rounded-[2px] bg-[#DFD5C0]"
              >
                <Image
                  src={windowPlate.image}
                  alt={windowPlate.alt}
                  fill
                  sizes="(max-width: 1024px) 94vw, 38vw"
                  className="object-cover"
                />
              </ImageReveal>
              <h3 className="mt-4 font-display text-2xl font-normal text-[#203B30]">
                {windowPlate.title}
              </h3>
              <p className="mt-1.5 text-[15px] leading-[1.65] text-[#545D53]">
                {windowPlate.detail}
              </p>
            </div>

            <div className="lg:pl-12">
              <ImageReveal
                direction="inset"
                delay={0.12}
                className="relative aspect-[16/11] w-full rounded-[2px] bg-[#DFD5C0]"
              >
                <Image
                  src={motifPlate.image}
                  alt={motifPlate.alt}
                  fill
                  sizes="(max-width: 1024px) 94vw, 32vw"
                  className="object-cover"
                />
              </ImageReveal>
              <h3 className="mt-4 font-display text-2xl font-normal text-[#203B30]">
                {motifPlate.title}
              </h3>
              <p className="mt-1.5 text-[15px] leading-[1.65] text-[#545D53]">
                {motifPlate.detail}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
