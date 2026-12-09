"use client";

import React from "react";
import Image from "next/image";
import { THARU_HERITAGE_PLATES } from "@/data/retreat";
import { LineReveal } from "@/components/animations/LineReveal";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { EditorialEyebrow } from "@/components/ui/FieldGraphics";
import { Reservation } from "@/components/sections/Reservation";

export default function OurStoryPage() {
  return (
    <>
      <section className="bg-[#EDE7D9] pb-20 pt-36 text-[#203B30]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <EditorialEyebrow tone="forest">Our Story</EditorialEyebrow>
          <LineReveal
            as="h1"
            immediate
            lines={[
              "Named for the timber canopy",
              "and the river clay of Chitwan.",
            ]}
            className="mt-5 max-w-4xl font-display text-[clamp(2.5rem,5vw,4.6rem)] font-normal leading-[1.03] tracking-[-0.025em] text-[#203B30]"
          />
          <p className="mt-6 max-w-2xl font-sans text-base leading-[1.68] text-[#292A21]/82 sm:text-[17px]">
            Saal &amp; Silt is a contemporary hospitality concept grounded in Nepal&apos;s
            Inner Terai: honoring how Tharu architecture, seasonal river silt, and Sal
            woodland form a single interconnected landscape.
          </p>
        </div>
      </section>

      <section className="bg-[#F1EBDD] py-20 text-[#203B30]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <ImageReveal direction="left">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[#DFD5C0]">
                <Image
                  src="/images/chitwan/culture/tharu-mokha-relief.jpg"
                  alt="Hand-sculpted Tharu Mokha clay relief surrounding blue timber door"
                  fill
                  sizes="(max-width: 1024px) 94vw, 46vw"
                  className="object-cover"
                />
              </div>
            </ImageReveal>

            <div className="space-y-5">
              <EditorialEyebrow tone="terracotta">Regional lineage</EditorialEyebrow>
              <h2 className="font-display text-[clamp(2rem,3.4vw,3.1rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[#203B30]">
                Architecture learned from the floodplain rather than imported onto it.
              </h2>
              <p className="font-sans text-base leading-[1.68] text-[#292A21]/82 sm:text-[17px]">
                Across Chitwan—from Golghat and Meghauli to Amaltari and Sauraha—enduring
                lodges and ancestral Tharu homes rely on breathable mud plaster, reed thatch,
                reclaimed timber, and shaded verandas that work passively with humid heat and
                monsoon rain.
              </p>
              <p className="font-display text-2xl italic leading-[1.35] text-[#A85F43]">
                &ldquo;Respectful hospitality treats indigenous craft and wild habitat as living
                neighbors, never as backdrop.&rdquo;
              </p>
            </div>
          </div>

          <div className="mt-20 grid gap-8 md:grid-cols-3">
            {THARU_HERITAGE_PLATES.map((plate) => (
              <div key={plate.id} className="border-t border-[#203B30]/14 pt-6">
                <EditorialEyebrow tone="terracotta">{plate.label}</EditorialEyebrow>
                <h3 className="mt-3 font-display text-2xl font-normal text-[#203B30]">
                  {plate.title}
                </h3>
                <p className="mt-2.5 font-sans text-[15px] leading-[1.65] text-[#555D51]">
                  {plate.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Reservation />
    </>
  );
}
