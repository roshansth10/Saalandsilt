"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LineReveal } from "@/components/animations/LineReveal";
import { EditorialEyebrow } from "@/components/ui/FieldGraphics";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

gsap.registerPlugin(ScrollTrigger);

/**
 * Full-bleed photographic storytelling scene introducing Chitwan's morning floodplain.
 */
export function LandscapeIntroduction() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = sectionRef.current;
    const bg = bgRef.current;
    if (!el || !bg || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bg,
        { scale: 1.07, yPercent: -3 },
        {
          scale: 1,
          yPercent: 3,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="landscape-intro"
      ref={sectionRef}
      className="scroll-mt-20 relative flex min-h-[84vh] items-end overflow-hidden bg-[#203B30] py-20 text-[#F1EBDD] md:min-h-[90vh] md:py-28"
    >
      <div ref={bgRef} className="absolute inset-0 will-change-transform">
        <Image
          src="/images/chitwan/rivers/hero-morning-glow-chitwan.jpg"
          alt="Golden morning mist over Chitwan floodplain grass with cattle egret"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#182A23]/92 via-[#182A23]/38 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <EditorialEyebrow tone="chalk">Chitwan Valley</EditorialEyebrow>
            <LineReveal
              as="h2"
              lines={["Where the forest", "meets the river."]}
              className="mt-4 font-display text-[clamp(2.4rem,4.8vw,5.1rem)] font-normal leading-[1.02] tracking-[-0.025em] text-[#F1EBDD]"
            />
          </div>

          <div className="max-w-md space-y-4">
            <p className="text-[17px] leading-[1.65] text-[#F1EBDD]/88">
              Wedged between the Mahabharat range and the Siwalik hills, Nepal&apos;s Inner
              Terai is a world shaped by monsoon silt, tall elephant grass, and ancient Sal
              woodland.
            </p>
            <p className="text-sm text-[#F1EBDD]/72">
              Protected within Chitwan National Park, a UNESCO World Heritage site since 1984.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
