"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { ChitwanPlate } from "@/data/retreat";

interface GalleryLightboxProps {
  photos: readonly ChitwanPlate[];
  activeIndex: number | null;
  onClose: () => void;
  onChange: (index: number) => void;
}

export function GalleryLightbox({
  photos,
  activeIndex,
  onClose,
  onChange,
}: GalleryLightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") onChange((activeIndex + 1) % photos.length);
      else if (e.key === "ArrowLeft")
        onChange((activeIndex - 1 + photos.length) % photos.length);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, photos.length, onClose, onChange]);

  if (activeIndex === null || !photos[activeIndex]) return null;

  const photo = photos[activeIndex];
  const prevIndex = (activeIndex - 1 + photos.length) % photos.length;
  const nextIndex = (activeIndex + 1) % photos.length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Photograph ${activeIndex + 1} of ${photos.length}`}
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#182A23]/96 p-5 text-[#F1EBDD] backdrop-blur-md md:p-10"
      onClick={onClose}
    >
      <div
        className="flex items-center justify-between border-b border-[#F1EBDD]/15 pb-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-4 text-sm">
          <span className="font-medium text-[#A85F43]">
            {activeIndex + 1} / {photos.length}
          </span>
          <span className="text-[#F1EBDD]/75">{photo.location}</span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close gallery lightbox"
          className="inline-flex size-10 cursor-pointer items-center justify-center rounded-[2px] border border-[#F1EBDD]/25 text-[#F1EBDD] hover:border-[#A85F43] hover:text-[#A85F43]"
        >
          <X size={18} strokeWidth={1.6} />
        </button>
      </div>

      <div
        className="relative mx-auto my-4 flex h-full max-h-[70vh] w-full max-w-6xl items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => onChange(prevIndex)}
          aria-label="Previous photograph"
          className="absolute left-0 z-10 inline-flex size-11 cursor-pointer items-center justify-center rounded-[2px] border border-[#F1EBDD]/25 bg-[#182A23]/85 text-[#F1EBDD] hover:border-[#A85F43] hover:text-[#A85F43] md:-left-14"
        >
          <ChevronLeft size={20} strokeWidth={1.5} />
        </button>

        <div className="relative h-full w-full overflow-hidden rounded-[2px] bg-[#203B30]">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="90vw"
            className="object-contain"
            priority
          />
        </div>

        <button
          type="button"
          onClick={() => onChange(nextIndex)}
          aria-label="Next photograph"
          className="absolute right-0 z-10 inline-flex size-11 cursor-pointer items-center justify-center rounded-[2px] border border-[#F1EBDD]/25 bg-[#182A23]/85 text-[#F1EBDD] hover:border-[#A85F43] hover:text-[#A85F43] md:-right-14"
        >
          <ChevronRight size={20} strokeWidth={1.5} />
        </button>
      </div>

      <div
        className="flex flex-col justify-between gap-2 border-t border-[#F1EBDD]/15 pt-4 sm:flex-row sm:items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="font-display text-2xl font-normal text-[#F1EBDD]">
          {photo.caption}
        </p>
        <p className="text-sm text-[#F1EBDD]/70">
          Photo: {photo.credit} ({photo.license})
        </p>
      </div>
    </div>
  );
}
