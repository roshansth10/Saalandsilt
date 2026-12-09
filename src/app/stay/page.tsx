"use client";

import React from "react";
import Image from "next/image";
import { ACCOMMODATION_CONCEPTS } from "@/data/retreat";
import { SoftBlurText } from "@/components/animations/SoftBlurText";
import { LineReveal } from "@/components/animations/LineReveal";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { LiquidButton } from "@/components/animations/LiquidButton";
import { EditorialEyebrow } from "@/components/ui/FieldGraphics";
import { Reservation } from "@/components/sections/Reservation";
import { useReservation } from "@/components/layout/ReservationContext";
import { cn } from "@/lib/utils";

export default function StayPage() {
  const { openReservation } = useReservation();

  return (
    <>
      <section className="bg-[#EDE7D9] pb-20 pt-36 text-[#203B30]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <EditorialEyebrow tone="forest">Concept architecture</EditorialEyebrow>
          <LineReveal
            as="h1"
            immediate
            lines={[
              "Low-rise timber, bamboo,",
              "and earthen shelter shaped for the Terai.",
            ]}
            className="mt-5 max-w-4xl font-display text-[clamp(2.5rem,5vw,4.6rem)] font-normal leading-[1.03] tracking-[-0.025em] text-[#203B30]"
          />
          <p className="mt-6 max-w-2xl font-sans text-base leading-[1.68] text-[#292A21]/82 sm:text-[17px]">
            Informed by contextual South Asian courtyard architecture and traditional Tharu
            mud-and-thatch craft, these four editable concept typologies prioritize deep shade,
            cross-ventilation, and regional materials over enclosed towers.
          </p>
        </div>
      </section>

      <section className="bg-[#F1EBDD] py-24 text-[#203B30]">
        <div className="mx-auto max-w-7xl space-y-24 px-6 lg:px-10">
          {ACCOMMODATION_CONCEPTS.map((item, idx) => (
            <article
              key={item.id}
              className="grid items-center gap-10 border-t border-[#203B30]/12 pt-16 first:border-t-0 first:pt-0 lg:grid-cols-12 lg:gap-14"
            >
              <div
                className={cn(
                  "lg:col-span-7",
                  idx % 2 === 1 ? "lg:order-2" : "",
                )}
              >
                <ImageReveal direction={idx % 2 === 0 ? "left" : "right"}>
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[#DFD5C0]">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 1024px) 94vw, 52vw"
                      className="object-cover"
                    />
                  </div>
                </ImageReveal>
              </div>

              <div className={cn("lg:col-span-5", idx % 2 === 1 ? "lg:order-1" : "")}>
                <EditorialEyebrow tone="terracotta">
                  0{idx + 1} — {item.conceptNote}
                </EditorialEyebrow>
                <SoftBlurText
                  as="h2"
                  text={item.name}
                  className="mt-3 font-display text-[clamp(2rem,3.4vw,3.1rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[#203B30]"
                />
                <p className="mt-2 font-display text-lg italic text-[#555D51]">
                  {item.orientation}
                </p>
                <p className="mt-5 font-sans text-base leading-[1.68] text-[#292A21]/82 sm:text-[17px]">
                  {item.description}
                </p>

                <div className="mt-7 flex flex-wrap gap-2.5 border-y border-[#203B30]/12 py-4">
                  {item.materials.map((m) => (
                    <span
                      key={m}
                      className="rounded-[2px] border border-[#203B30]/15 bg-[#EDE7D9] px-3 py-1 font-sans text-[13px] font-medium text-[#203B30]"
                    >
                      {m}
                    </span>
                  ))}
                </div>

                <div className="mt-8">
                  <LiquidButton
                    variant="forest"
                    withArrow
                    onClick={() => openReservation(item.name)}
                  >
                    Reserve Your Stay
                  </LiquidButton>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Reservation />
    </>
  );
}
