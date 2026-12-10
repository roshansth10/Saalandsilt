"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Expand } from "lucide-react";
import type { ChitwanPlate } from "@/data/retreat";
import { ClickEffect } from "@/components/animations/ClickEffect";
import { GalleryLightbox } from "@/components/gallery/GalleryLightbox";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

interface OliverParallaxProps {
  photos: readonly ChitwanPlate[];
}

const ASPECTS = ["aspect-[3/4]", "aspect-[4/3]", "aspect-[5/4]"] as const;
const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

interface ArchivePlateCardProps {
  photo: ChitwanPlate;
  aspectClass: string;
  sizes: string;
  delay?: number;
  prefersReducedMotion: boolean;
  className?: string;
  onSelect: () => void;
}

/**
 * Single Visual Archive plate with viewport fade-up + upward clip reveal and subtle scale settle.
 */
function ArchivePlateCard({
  photo,
  aspectClass,
  sizes,
  delay = 0,
  prefersReducedMotion,
  className,
  onSelect,
}: ArchivePlateCardProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`Open ${photo.caption}`}
      className={cn(
        "group flex w-full cursor-pointer flex-col text-left focus-visible:outline-2 focus-visible:outline-[#A85F43]",
        className,
      )}
    >
      <motion.div
        className="flex w-full flex-col will-change-[transform,opacity]"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.14 }}
        transition={{ duration: 0.85, delay, ease: REVEAL_EASE }}
      >
        <motion.div
          className={cn(
            "relative w-full overflow-hidden rounded-[2px] bg-[#203B30] will-change-[clip-path]",
            aspectClass,
          )}
          initial={
            prefersReducedMotion ? false : { clipPath: "inset(12% 0% 0% 0%)" }
          }
          whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.9, delay, ease: REVEAL_EASE }}
        >
          <motion.div
            className="relative size-full will-change-transform"
            initial={prefersReducedMotion ? false : { scale: 1.07 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.14 }}
            transition={{ duration: 1.05, delay, ease: REVEAL_EASE }}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes={sizes}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </motion.div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#182A23]/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <span className="pointer-events-none absolute right-3 top-3 inline-flex size-9 items-center justify-center rounded-[2px] border border-[#F1EBDD]/40 bg-[#182A23]/80 text-[#F1EBDD] opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
            <Expand size={14} strokeWidth={1.6} />
          </span>
        </motion.div>
        <p className="mt-3.5 text-[15px] leading-[1.45] text-[#F1EBDD]/88 transition-colors group-hover:text-[#F1EBDD]">
          {photo.caption}
        </p>
        <p className="mt-0.5 text-[13px] text-[#F1EBDD]/55">{photo.location}</p>
      </motion.div>
    </button>
  );
}

function ParallaxColumn({
  items,
  allPhotos,
  y,
  offsetClass,
  columnIndex,
  prefersReducedMotion,
  onSelect,
}: {
  items: readonly ChitwanPlate[];
  allPhotos: readonly ChitwanPlate[];
  y: MotionValue<number>;
  offsetClass: string;
  columnIndex: number;
  prefersReducedMotion: boolean;
  onSelect: (index: number) => void;
}) {
  return (
    <motion.div
      className={cn("relative flex w-1/3 flex-col gap-12", offsetClass)}
      style={{ y }}
    >
      {items.map((photo, idx) => {
        const globalIndex = allPhotos.findIndex((p) => p.id === photo.id);
        const aspectClass = ASPECTS[(idx + columnIndex) % ASPECTS.length];

        return (
          <ArchivePlateCard
            key={photo.id}
            photo={photo}
            aspectClass={aspectClass}
            sizes="(max-width: 768px) 92vw, 31vw"
            delay={columnIndex * 0.08}
            prefersReducedMotion={prefersReducedMotion}
            onSelect={() => onSelect(globalIndex >= 0 ? globalIndex : 0)}
          />
        );
      })}
    </motion.div>
  );
}

/**
 * Skiper UI #30 Oliver Parallax:
 * 3 opposing-speed vertical columns, 9 unique Chitwan photos (zero repetition),
 * generous breathing room, fade-up image reveals, 15px captions, restrained ClickEffect, and Lightbox.
 */
export function OliverParallax({ photos }: OliverParallaxProps) {
  const galleryRef = useRef<HTMLDivElement | null>(null);
  const scopeRef = useRef<HTMLDivElement | null>(null);
  const [viewportHeight, setViewportHeight] = useState(900);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const { stop, start } = useSmoothScroll();

  useEffect(() => {
    const update = () => setViewportHeight(window.innerHeight);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: galleryRef,
    offset: ["start end", "end start"],
  });

  const travel = prefersReducedMotion ? 0 : Math.min(viewportHeight, 940);
  const y1 = useTransform(scrollYProgress, [0, 1], [-travel * 0.12, travel * 0.16]);
  const y2 = useTransform(scrollYProgress, [0, 1], [travel * 0.18, -travel * 0.18]);
  const y3 = useTransform(scrollYProgress, [0, 1], [-travel * 0.08, travel * 0.14]);

  const col1 = photos.filter((_, idx) => idx % 3 === 0);
  const col2 = photos.filter((_, idx) => idx % 3 === 1);
  const col3 = photos.filter((_, idx) => idx % 3 === 2);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    stop();
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    start();
  };

  return (
    <div ref={scopeRef} className="relative">
      <ClickEffect scope={scopeRef} variant="ring" color="#F1EBDD" size={44} duration={340}>
        {/* Desktop 3-Column Oliver Parallax */}
        <div
          ref={galleryRef}
          className="relative hidden overflow-hidden bg-[#182A23] px-6 py-24 md:block lg:px-10"
        >
          <div className="mx-auto flex max-w-7xl items-start gap-9 lg:gap-12">
            <ParallaxColumn
              items={col1}
              allPhotos={photos}
              y={y1}
              offsetClass="mt-8"
              columnIndex={0}
              prefersReducedMotion={prefersReducedMotion}
              onSelect={openLightbox}
            />
            <ParallaxColumn
              items={col2}
              allPhotos={photos}
              y={y2}
              offsetClass="-mt-4"
              columnIndex={1}
              prefersReducedMotion={prefersReducedMotion}
              onSelect={openLightbox}
            />
            <ParallaxColumn
              items={col3}
              allPhotos={photos}
              y={y3}
              offsetClass="mt-16"
              columnIndex={2}
              prefersReducedMotion={prefersReducedMotion}
              onSelect={openLightbox}
            />
          </div>
        </div>

        {/* Mobile Adapted Gallery */}
        <div className="grid grid-cols-1 gap-10 px-5 py-8 md:hidden">
          {photos.map((photo, index) => (
            <ArchivePlateCard
              key={photo.id}
              photo={photo}
              aspectClass={index % 2 === 0 ? "aspect-[4/3]" : "aspect-[4/5]"}
              sizes="90vw"
              prefersReducedMotion={prefersReducedMotion}
              className={index % 2 === 1 ? "pl-5" : "pr-5"}
              onSelect={() => openLightbox(index)}
            />
          ))}
        </div>
      </ClickEffect>

      <GalleryLightbox
        photos={photos}
        activeIndex={lightboxIndex}
        onClose={closeLightbox}
        onChange={setLightboxIndex}
      />
    </div>
  );
}
