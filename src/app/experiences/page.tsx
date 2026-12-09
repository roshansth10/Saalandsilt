"use client";

import React from "react";
import Image from "next/image";
import { EXPERIENCES_LIST } from "@/data/retreat";
import { SoftBlurText } from "@/components/animations/SoftBlurText";
import { LineReveal } from "@/components/animations/LineReveal";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { EditorialEyebrow } from "@/components/ui/FieldGraphics";
import { ResponsibleWilderness } from "@/components/sections/ResponsibleWilderness";
import { Reservation } from "@/components/sections/Reservation";

const SEASONS = [
  {
    window: "October — March",
    title: "Cool mist and migratory birds",
    detail:
      "Clear winter afternoons around 25°C, thick morning mist drifting over the Rapti River, and migratory ducks, storks, and flycatchers along the wetlands.",
  },
  {
    window: "April — June",
    title: "Dry grasslands and warm silt",
    detail:
      "Golden elephant grass cut naturally along corridors, clear sighting lines near perennial waterholes, and warm Terai days rising toward 43°C.",
  },
  {
    window: "July — September",
    title: "Monsoon floodplains",
    detail:
      "Swollen Rapti and Narayani channels replenishing the oxbow wetlands, deep emerald Sal canopies, and quiet seasonal stillness.",
  },
] as const;

export default function ExperiencesPage() {
  return (
    <>
      <section className="bg-[#182A23] pb-20 pt-36 text-[#F1EBDD]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <EditorialEyebrow tone="chalk">Chitwan field days</EditorialEyebrow>
          <LineReveal
            as="h1"
            immediate
            lines={[
              "Slow, respectful ways",
              "to move with the Terai landscape.",
            ]}
            className="mt-5 max-w-4xl font-display text-[clamp(2.5rem,5vw,4.6rem)] font-normal leading-[1.03] tracking-[-0.025em] text-[#F1EBDD]"
          />
          <p className="mt-6 max-w-2xl font-sans text-base leading-[1.68] text-[#F1EBDD]/78 sm:text-[17px]">
            Every experience is rooted in regional Chitwan practice—from wooden dugout
            canoeing and unhurried forest walks to Tharu village hospitality, with zero
            elephant riding or staged wildlife encounters.
          </p>
        </div>
      </section>

      <section className="bg-[#F1EBDD] py-24 text-[#203B30]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-10 md:grid-cols-2 lg:gap-12">
            {EXPERIENCES_LIST.map((exp, idx) => (
              <article
                key={exp.id}
                className="flex flex-col overflow-hidden rounded-[2px] border border-[#203B30]/12 bg-[#EDE7D9]"
              >
                <ImageReveal direction={idx % 2 === 0 ? "up" : "inset"}>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#DFD5C0]">
                    <Image
                      src={exp.image}
                      alt={exp.alt}
                      fill
                      sizes="(max-width: 768px) 94vw, 46vw"
                      className="object-cover"
                    />
                  </div>
                </ImageReveal>
                <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                  <div>
                    <div className="flex items-center justify-between gap-4 font-sans text-[12px] font-medium tracking-[0.06em]">
                      <span className="text-[#A85F43]">{exp.index}</span>
                      <span className="text-[#555D51]">{exp.subtitle}</span>
                    </div>
                    <h2 className="mt-3 font-display text-3xl font-normal tracking-[-0.02em] text-[#203B30]">
                      {exp.title}
                    </h2>
                    <p className="mt-3 font-sans text-base leading-[1.66] text-[#292A21]/82">
                      {exp.description}
                    </p>
                  </div>
                  <p className="mt-6 border-t border-[#203B30]/12 pt-4 font-sans text-sm font-medium text-[#203B30]/80">
                    {exp.ethicsNote}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#DFD5C0]/55 py-20 text-[#203B30]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <EditorialEyebrow tone="forest">Terai seasonal calendar</EditorialEyebrow>
          <SoftBlurText
            as="h2"
            text="Three distinct seasons across the floodplain."
            className="mt-4 max-w-2xl font-display text-[clamp(2rem,3.6vw,3.1rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[#203B30]"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {SEASONS.map((s) => (
              <div
                key={s.window}
                className="rounded-[2px] border border-[#203B30]/12 bg-[#F1EBDD] p-7"
              >
                <span className="font-sans text-[12px] font-semibold tracking-[0.06em] text-[#A85F43]">
                  {s.window}
                </span>
                <h3 className="mt-3 font-display text-2xl font-normal text-[#203B30]">
                  {s.title}
                </h3>
                <p className="mt-3 font-sans text-[15px] leading-[1.65] text-[#555D51]">
                  {s.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ResponsibleWilderness />
      <Reservation />
    </>
  );
}
