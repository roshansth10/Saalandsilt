"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ACCOMMODATION_CONCEPTS } from "@/data/retreat";
import { SoftBlurText } from "@/components/animations/SoftBlurText";
import { LiquidButton } from "@/components/animations/LiquidButton";
import { EditorialEyebrow } from "@/components/ui/FieldGraphics";
import { useReservation } from "@/components/layout/ReservationContext";
import { cn } from "@/lib/utils";

/**
 * Full-bleed 50/50 split-screen accommodation showcase.
 */
export function Accommodation() {
  const [selectedId, setSelectedId] = useState<string>(ACCOMMODATION_CONCEPTS[0].id);
  const { openReservation } = useReservation();

  const active =
    ACCOMMODATION_CONCEPTS.find((c) => c.id === selectedId) ?? ACCOMMODATION_CONCEPTS[0];

  return (
    <section className="border-y border-[#203B30]/12 bg-[#F1EBDD] text-[#203B30]">
      <div className="grid lg:min-h-[88vh] lg:grid-cols-2">
        {/* Left: Full-Bleed Architectural Photograph */}
        <div className="relative min-h-[380px] overflow-hidden bg-[#DFD5C0] lg:min-h-[88vh]">
          {ACCOMMODATION_CONCEPTS.map((item) => {
            const isSelected = item.id === active.id;
            return (
              <div
                key={item.id}
                aria-hidden={!isSelected}
                className={cn(
                  "absolute inset-0 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  isSelected
                    ? "z-10 scale-100 opacity-100"
                    : "pointer-events-none z-0 scale-[1.03] opacity-0",
                )}
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            );
          })}
        </div>

        {/* Right: Quiet Editorial Typology Selector */}
        <div className="flex flex-col justify-between px-5 py-16 sm:px-10 md:py-24 lg:px-14 xl:px-20">
          <div>
            <EditorialEyebrow>Living architecture</EditorialEyebrow>
            <SoftBlurText
              as="h2"
              text="Rest, shaped by shade and timber."
              className="mt-3 font-display text-[clamp(2.2rem,4vw,4.3rem)] font-normal leading-[1.04] tracking-[-0.025em] text-[#203B30]"
            />
            <p className="mt-4 max-w-lg text-[17px] leading-[1.65] text-[#203B30]/80">
              Four editable retreat typologies conceived around split-bamboo shade screens,
              breathable mud plaster, and deep verandas oriented toward the river breeze.
            </p>

            {/* Clean Typology Tabs */}
            <div className="mt-10 divide-y divide-[#203B30]/12 border-y border-[#203B30]/12">
              {ACCOMMODATION_CONCEPTS.map((item) => {
                const isSelected = item.id === active.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={cn(
                      "flex w-full cursor-pointer items-center justify-between py-4 text-left transition-colors",
                      isSelected
                        ? "text-[#A85F43]"
                        : "text-[#203B30]/80 hover:text-[#203B30]",
                    )}
                  >
                    <span className="font-display text-2xl font-normal tracking-[-0.015em]">
                      {item.name}
                    </span>
                    <span className="text-sm text-[#545D53]">{item.orientation}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 space-y-4">
              <p className="text-[16px] leading-[1.65] text-[#203B30]/85">
                {active.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {active.materials.map((mat) => (
                  <span
                    key={mat}
                    className="rounded-[2px] border border-[#203B30]/16 bg-[#F7F3EA] px-3 py-1 text-[13px] text-[#203B30]"
                  >
                    {mat}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3 pt-4">
            <LiquidButton href="/stay" variant="forest" size="md" withArrow>
              Explore spaces
            </LiquidButton>
            <LiquidButton
              variant="outline-forest"
              size="md"
              onClick={() => openReservation(active.name)}
            >
              Reserve Your Stay
            </LiquidButton>
          </div>
        </div>
      </div>
    </section>
  );
}
