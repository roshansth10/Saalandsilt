"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { Columns3, Expand, LayoutGrid } from "lucide-react";
import { GALLERY_PHOTOS, type ArchiveCategory } from "@/data/retreat";
import { LineReveal } from "@/components/animations/LineReveal";
import { ClickEffect } from "@/components/animations/ClickEffect";
import { OliverParallax } from "@/components/gallery/OliverParallax";
import { GalleryLightbox } from "@/components/gallery/GalleryLightbox";
import { EditorialEyebrow } from "@/components/ui/FieldGraphics";
import { Reservation } from "@/components/sections/Reservation";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";
import { cn } from "@/lib/utils";

const CATEGORIES: { id: "all" | ArchiveCategory; label: string }[] = [
  { id: "all", label: "All Plates (9)" },
  { id: "rivers", label: "Rivers" },
  { id: "landscapes", label: "Landscapes" },
  { id: "wildlife", label: "Wildlife" },
  { id: "culture", label: "Tharu Culture" },
  { id: "architecture", label: "Architecture" },
];

export default function GalleryPage() {
  const [viewMode, setViewMode] = useState<"parallax" | "index">("parallax");
  const [category, setCategory] = useState<"all" | ArchiveCategory>("all");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const scopeRef = useRef<HTMLDivElement | null>(null);
  const { stop, start } = useSmoothScroll();

  const filtered =
    category === "all"
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === category);

  const openLightbox = (idx: number) => {
    setLightboxIdx(idx);
    stop();
  };

  const closeLightbox = () => {
    setLightboxIdx(null);
    start();
  };

  return (
    <>
      <section className="bg-[#182A23] pb-12 pt-36 text-[#F1EBDD]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <EditorialEyebrow tone="chalk">Chitwan field gallery</EditorialEyebrow>
          <div className="mt-4 flex flex-col justify-between gap-8 border-b border-[#F1EBDD]/15 pb-10 lg:flex-row lg:items-end">
            <div>
              <LineReveal
                as="h1"
                immediate
                lines={[
                  "Nine unhurried views",
                  "across river, forest, and village.",
                ]}
                className="max-w-4xl font-display text-[clamp(2.5rem,5vw,4.4rem)] font-normal leading-[1.04] tracking-[-0.025em] text-[#F1EBDD]"
              />
              <p className="mt-5 max-w-xl font-sans text-base leading-[1.68] text-[#F1EBDD]/78 sm:text-[17px]">
                Nine unique open-license documentary photographs—never repeated—sourced from
                Wikimedia Commons with full photographer attribution.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  setViewMode("parallax");
                  setCategory("all");
                }}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-2 rounded-[2px] border px-4 py-2.5 font-sans text-sm font-medium transition-colors",
                  viewMode === "parallax"
                    ? "border-[#A85F43] bg-[#A85F43] text-[#F1EBDD]"
                    : "border-[#F1EBDD]/25 text-[#F1EBDD]/82 hover:border-[#F1EBDD]/60",
                )}
              >
                <Columns3 size={15} />
                <span>Oliver Parallax</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("index")}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-2 rounded-[2px] border px-4 py-2.5 font-sans text-sm font-medium transition-colors",
                  viewMode === "index"
                    ? "border-[#A85F43] bg-[#A85F43] text-[#F1EBDD]"
                    : "border-[#F1EBDD]/25 text-[#F1EBDD]/82 hover:border-[#F1EBDD]/60",
                )}
              >
                <LayoutGrid size={15} />
                <span>Filtered Plates</span>
              </button>
            </div>
          </div>

          {viewMode === "index" && (
            <div className="mt-7 flex flex-wrap gap-2.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={cn(
                    "cursor-pointer rounded-[2px] border px-4 py-2 font-sans text-sm transition-colors",
                    category === cat.id
                      ? "border-[#F1EBDD] bg-[#F1EBDD] font-semibold text-[#203B30]"
                      : "border-[#F1EBDD]/22 text-[#F1EBDD]/78 hover:border-[#A85F43] hover:text-[#F1EBDD]",
                  )}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {viewMode === "parallax" ? (
        <section className="bg-[#182A23] pb-20 text-[#F1EBDD]">
          <OliverParallax photos={GALLERY_PHOTOS} />
        </section>
      ) : (
        <section ref={scopeRef} className="bg-[#182A23] pb-24 pt-6 text-[#F1EBDD]">
          <ClickEffect scope={scopeRef} variant="ring" color="#F1EBDD" size={44} duration={340}>
            <div className="mx-auto grid max-w-7xl gap-10 px-6 sm:grid-cols-2 lg:grid-cols-3 lg:px-10">
              {filtered.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => openLightbox(idx)}
                  className="group flex cursor-pointer flex-col text-left focus-visible:outline-2 focus-visible:outline-[#A85F43]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[#203B30]">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 768px) 92vw, 31vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-3 top-3 inline-flex size-8 items-center justify-center rounded-[2px] bg-[#182A23]/80 text-[#F1EBDD] opacity-0 transition-opacity group-hover:opacity-100">
                      <Expand size={14} />
                    </span>
                  </div>
                  <div className="mt-4 flex items-baseline gap-3">
                    <span className="font-sans text-[12px] font-medium text-[#A85F43]">
                      0{idx + 1}
                    </span>
                    <span className="flex-1 font-sans text-[15px] leading-[1.45] text-[#F1EBDD]/90">
                      {photo.caption}
                    </span>
                  </div>
                  <span className="mt-1 pl-7 font-sans text-[13px] text-[#DFD5C0]/72">
                    {photo.credit} · {photo.license}
                  </span>
                </button>
              ))}
            </div>
          </ClickEffect>

          <GalleryLightbox
            photos={filtered}
            activeIndex={lightboxIdx}
            onClose={closeLightbox}
            onChange={setLightboxIdx}
          />
        </section>
      )}

      <Reservation />
    </>
  );
}
