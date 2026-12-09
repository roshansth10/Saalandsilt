"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RIVER_WAYPOINTS } from "@/data/retreat";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { LineReveal } from "@/components/animations/LineReveal";
import { EditorialEyebrow } from "@/components/ui/FieldGraphics";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

/**
 * Animation E — River Line Drawing:
 * A fine editorial SVG river-bend line draws progressively with scroll while
 * three floodplain landscape photographs reveal along its path.
 */
export function RiverJourney() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = sectionRef.current;
    const path = pathRef.current;
    if (!el || !path || prefersReducedMotion) return;

    const length = path.getTotalLength();
    gsap.set(path, {
      strokeDasharray: length,
      strokeDashoffset: length,
    });

    const ctx = gsap.context(() => {
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top 75%",
          end: "bottom 75%",
          scrub: 0.7,
        },
      });

      gsap.fromTo(
        ".river-point-dot",
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          stagger: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 65%",
            once: true,
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#F1EBDD] py-24 text-[#203B30] md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-2xl">
          <EditorialEyebrow>Rapti &amp; Narayani Watershed</EditorialEyebrow>
          <LineReveal
            as="h2"
            lines={["Shaped by braided water", "and seasonal silt."]}
            className="mt-3 font-display text-[clamp(2.2rem,4.2vw,4.5rem)] font-normal leading-[1.04] tracking-[-0.025em] text-[#203B30]"
          />
          <p className="mt-5 text-[17px] leading-[1.65] text-[#203B30]/78">
            Every monsoon rewrites the sandbanks of Chitwan, carving oxbow lakes and
            feeding the tall grasslands that sustain the riverine corridor.
          </p>
        </div>

        {/* Fine Editorial River SVG Line (Desktop) */}
        <div className="relative mt-14 hidden lg:block">
          <svg
            viewBox="0 0 1200 130"
            fill="none"
            className="h-28 w-full overflow-visible"
            aria-hidden="true"
          >
            {/* Subtle faint base contour */}
            <path
              d="M 20 88 C 210 22, 340 116, 560 64 C 760 16, 920 108, 1180 42"
              stroke="#789795"
              strokeWidth="1"
              strokeOpacity="0.28"
            />
            {/* Animated River Line Drawing */}
            <path
              ref={pathRef}
              d="M 20 88 C 210 22, 340 116, 560 64 C 760 16, 920 108, 1180 42"
              stroke="#A85F43"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <circle cx="195" cy="54" r="4.5" fill="#A85F43" className="river-point-dot" />
            <circle cx="590" cy="58" r="4.5" fill="#A85F43" className="river-point-dot" />
            <circle cx="1010" cy="68" r="4.5" fill="#A85F43" className="river-point-dot" />
          </svg>
        </div>

        {/* Three Staggered Floodplain Photographs */}
        <div className="mt-10 grid gap-10 md:grid-cols-3 lg:mt-4 lg:gap-12">
          {RIVER_WAYPOINTS.map((point, idx) => (
            <article
              key={point.id}
              className={cn(
                "flex flex-col",
                idx === 1 ? "md:mt-10" : idx === 2 ? "md:mt-4" : "",
              )}
            >
              <ImageReveal
                direction={idx === 0 ? "up" : idx === 1 ? "inset" : "right"}
                delay={idx * 0.08}
                className="relative aspect-[4/3] w-full rounded-[2px] bg-[#DFD5C0]"
              >
                <Image
                  src={point.src}
                  alt={point.alt}
                  fill
                  sizes="(max-width: 768px) 94vw, 30vw"
                  className="object-cover"
                />
              </ImageReveal>
              <h3 className="mt-4 font-display text-2xl font-normal tracking-[-0.015em] text-[#203B30]">
                {point.label}
              </h3>
              <p className="mt-1.5 text-[15px] leading-[1.6] text-[#545D53]">
                {point.caption}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
