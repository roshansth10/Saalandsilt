"use client";

import React from "react";
import Image from "next/image";
import { CONSERVATION_PILLARS } from "@/data/retreat";
import { SoftBlurText } from "@/components/animations/SoftBlurText";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { EditorialEyebrow } from "@/components/ui/FieldGraphics";

export function ResponsibleWilderness() {
  return (
    <section className="bg-[#F1EBDD] py-24 text-[#203B30] md:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <div>
            <EditorialEyebrow>Responsible wilderness</EditorialEyebrow>
            <SoftBlurText
              as="h2"
              text="Treading lightly on ancient ground."
              className="mt-3 font-display text-[clamp(2.2rem,4.2vw,4.4rem)] font-normal leading-[1.04] tracking-[-0.025em] text-[#203B30]"
            />
            <p className="mt-5 text-[17px] leading-[1.65] text-[#203B30]/82">
              Chitwan&apos;s survival rests on habitat protection and community-led
              buffer-zone stewardship. Saal &amp; Silt is conceived around low-impact earthen
              shelter, quiet boat and foot observation, zero captive-animal activities,
              and respect for neighboring Tharu communities.
            </p>

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              {CONSERVATION_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="border-t border-[#203B30]/15 pt-4"
                >
                  <span className="font-display text-3xl font-normal tracking-[-0.02em] text-[#A85F43]">
                    {pillar.number}
                  </span>
                  <h3 className="mt-2 font-sans text-base font-semibold text-[#203B30]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-[1.6] text-[#545D53]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <ImageReveal
              direction="right"
              className="relative aspect-[16/10] w-full rounded-[2px] bg-[#DFD5C0]"
            >
              <Image
                src="/images/chitwan/wildlife/gharial-chitwan.jpg"
                alt="Female and juvenile Gharial crocodile basking on Chitwan sandy bank"
                fill
                sizes="(max-width: 1024px) 94vw, 44vw"
                className="object-cover"
              />
            </ImageReveal>
            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 text-[14px] text-[#545D53]">
              <span>Endangered Gharial on undisturbed river silt</span>
              <span>Photo: Charles J. Sharp</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
