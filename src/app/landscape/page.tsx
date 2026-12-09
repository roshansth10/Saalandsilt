"use client";

import React from "react";
import Image from "next/image";
import { LANDSCAPE_CONTRASTS } from "@/data/retreat";
import { SoftBlurText } from "@/components/animations/SoftBlurText";
import { LineReveal } from "@/components/animations/LineReveal";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { EditorialEyebrow } from "@/components/ui/FieldGraphics";
import { Reservation } from "@/components/sections/Reservation";

const WILDLIFE_PLATES = [
  {
    name: "Greater One-Horned Rhinoceros",
    latin: "Rhinoceros unicornis",
    note: "Chitwan shelters the world's second-largest population across alluvial tall grass and oxbow wallows.",
    src: "/images/chitwan/wildlife/rhino-portrait-sharp.jpg",
    alt: "Greater one-horned rhinoceros in Chitwan National Park",
  },
  {
    name: "Gharial",
    latin: "Gavialis gangeticus",
    note: "Critically endangered fish-eating river crocodilian dependent on clean, undisturbed Rapti and Narayani sandbanks.",
    src: "/images/chitwan/wildlife/gharial-chitwan.jpg",
    alt: "Female and juvenile Gharial resting on Chitwan river silt",
  },
  {
    name: "Stork-billed Kingfisher",
    latin: "Pelargopsis capensis",
    note: "One of over 525 recorded bird species thriving between shaded forest creeks and open riverbanks.",
    src: "/images/chitwan/wildlife/stork-billed-kingfisher.jpg",
    alt: "Stork-billed kingfisher perched in Chitwan National Park",
  },
] as const;

export default function LandscapePage() {
  return (
    <>
      <section className="relative flex min-h-[72vh] items-end overflow-hidden bg-[#182A23] pb-16 pt-36 text-[#F1EBDD]">
        <Image
          src="/images/chitwan/rivers/narayani-river-view.jpg"
          alt="Narayani River basin and distant foothills in Chitwan, Nepal"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(24,42,35,0.45) 0%, rgba(24,42,35,0.28) 45%, rgba(24,42,35,0.88) 100%)",
          }}
        />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
          <EditorialEyebrow tone="chalk">UNESCO World Heritage Site #284</EditorialEyebrow>
          <LineReveal
            as="h1"
            immediate
            lines={[
              "The subtropical ecology",
              "of Nepal's Inner Terai.",
            ]}
            className="mt-4 max-w-4xl font-display text-[clamp(2.5rem,5vw,4.6rem)] font-normal leading-[1.03] tracking-[-0.025em] text-[#F1EBDD]"
          />
          <p className="mt-5 max-w-xl font-sans text-base leading-[1.68] text-[#F1EBDD]/88 sm:text-[17px]">
            93,200 hectares of protected Sal forest, alluvial grassland, and braided river
            corridors bounded by the Narayani, Rapti, and Reu rivers.
          </p>
        </div>
      </section>

      <section className="bg-[#F1EBDD] py-24 text-[#203B30]">
        <div className="mx-auto max-w-7xl space-y-20 px-6 lg:px-10">
          {LANDSCAPE_CONTRASTS.map((habitat, idx) => (
            <div
              key={habitat.id}
              className="grid items-center gap-10 border-b border-[#203B30]/12 pb-16 last:border-b-0 last:pb-0 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14"
            >
              <ImageReveal direction={idx % 2 === 0 ? "left" : "right"}>
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] bg-[#DFD5C0]">
                  <Image
                    src={habitat.image}
                    alt={habitat.alt}
                    fill
                    sizes="(max-width: 1024px) 94vw, 54vw"
                    className="object-cover"
                  />
                </div>
              </ImageReveal>
              <div>
                <EditorialEyebrow tone="terracotta">
                  {habitat.index} — {habitat.eyebrow}
                </EditorialEyebrow>
                <SoftBlurText
                  as="h2"
                  text={habitat.title}
                  className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] font-normal tracking-[-0.02em] text-[#203B30]"
                />
                <p className="mt-1 font-display text-lg italic text-[#555D51]">
                  {habitat.latin}
                </p>
                <p className="mt-4 font-sans text-base leading-[1.68] text-[#292A21]/82 sm:text-[17px]">
                  {habitat.summary}
                </p>
                <p className="mt-5 font-sans text-sm font-medium text-[#555D51]">
                  {habitat.ecologyNote}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#203B30] py-24 text-[#F1EBDD]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <EditorialEyebrow tone="chalk">Keystone wildlife</EditorialEyebrow>
          <LineReveal
            as="h2"
            lines={[
              "Resident species of the",
              "Rapti and Narayani corridors.",
            ]}
            className="mt-4 max-w-2xl font-display text-[clamp(2rem,3.8vw,3.4rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[#F1EBDD]"
          />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {WILDLIFE_PLATES.map((sp) => (
              <article key={sp.name} className="flex flex-col">
                <ImageReveal direction="up">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[#182A23]">
                    <Image
                      src={sp.src}
                      alt={sp.alt}
                      fill
                      sizes="(max-width: 768px) 94vw, 31vw"
                      className="object-cover"
                    />
                  </div>
                </ImageReveal>
                <h3 className="mt-5 font-display text-2xl font-normal text-[#F1EBDD]">
                  {sp.name}
                </h3>
                <p className="mt-0.5 font-display text-base italic text-[#DFD5C0]">
                  {sp.latin}
                </p>
                <p className="mt-3 font-sans text-[15px] leading-[1.65] text-[#F1EBDD]/82">
                  {sp.note}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Reservation />
    </>
  );
}
