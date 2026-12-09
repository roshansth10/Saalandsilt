"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ApertureReveal } from "@/components/animata/scroll/aperture-reveal";
import { SwappingText } from "@/components/animations/SwappingText";
import { LiquidButton } from "@/components/animations/LiquidButton";
import { useReservation } from "@/components/layout/ReservationContext";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

/**
 * Fixed Aperture Reveal Hero:
 * - Warm chalk ground (#EDE7D9) with deep forest ink (#243B30).
 * - Preserves Animata ApertureReveal's exact pill opening in the headline that expands
 *   across the stage as the visitor scrolls.
 * - Cleanly separates initial intro/supporting layers from the expanding media layer
 *   and final full-stage caption layer (with dark protective gradient scrim).
 */
export function ApertureHero() {
  const { openReservation } = useReservation();
  const { scrollTo } = useSmoothScroll();
  const introScopeRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isScrolledHero, setIsScrolledHero] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolledHero(window.scrollY > 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const el = introScopeRef.current;
    if (!el || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-stagger",
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.09,
          ease: "power3.out",
          delay: 0.08,
        },
      );
    }, el);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <div ref={introScopeRef}>
      {/* Desktop & Tablet Official Aperture Reveal */}
      <div className="hidden md:block">
        <ApertureReveal
          length={2.2}
          className="[--aperture-accent-ink:#F1EBDD] [--aperture-accent:#A85F43] [--aperture-font:var(--font-display)] [--aperture-ground:#EDE7D9] [--aperture-ink:#243B30] [--aperture-opening:#D6C5A7] dark:[--aperture-ground:#EDE7D9] dark:[--aperture-ink:#243B30] dark:[--aperture-opening:#D6C5A7]"
        >
          {/* Layer 2A — Introductory Label & Swapping Headline (visible before scroll, dissolves cleanly) */}
          <div
            className="pointer-events-none absolute inset-x-0 top-24 z-4 mx-auto flex max-w-7xl items-center justify-between px-8"
            style={{ opacity: "clamp(0, 1 - var(--e, 0) * 2.4, 1)" } as React.CSSProperties}
          >
            <p className="hero-stagger font-sans text-xs font-medium tracking-[0.06em] text-[#A85F43]">
              Chitwan, Nepal
            </p>
            <div className="hero-stagger font-display text-lg text-[#243B30]/85">
              <SwappingText align="left" />
            </div>
          </div>

          {/* Layer 3 — Aperture Headline with Pill Opening (kept untransformed for accurate opening measurement) */}
          <ApertureReveal.Headline
            as="h1"
            className="pb-24 font-display font-normal tracking-[-0.025em] text-[#243B30] text-[clamp(3.15rem,5.9vw,6.4rem)] leading-[0.98]"
          >
            <ApertureReveal.Lead>A slower way</ApertureReveal.Lead>
            <ApertureReveal.Opening className="h-[0.78em] w-[1.85em]">
              <Image
                src="/images/chitwan/rivers/rapti-sauraha-wide.jpg"
                alt="Dugout canoe on the Rapti River beside green Chitwan forest"
                width={2400}
                height={1520}
                className="hidden size-full object-cover group-data-static/aperture:block"
                priority
              />
            </ApertureReveal.Opening>
            <ApertureReveal.Trail>into the wild.</ApertureReveal.Trail>
          </ApertureReveal.Headline>

          {/* Layer 2B — Readable Supporting Copy & Initial CTAs below Headline (visible at y=0) */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-24 z-4 mx-auto flex max-w-2xl flex-col items-center px-6 text-center md:bottom-28"
            style={{ opacity: "clamp(0, 1 - var(--e, 0) * 2.8, 1)" } as React.CSSProperties}
          >
            <p className="hero-stagger text-[17px] leading-[1.6] text-[#243B30]/88">
              Discover a quieter connection with the forests, rivers and landscapes of Chitwan.
            </p>
            <div
              className={`hero-stagger mt-6 flex flex-wrap items-center justify-center gap-3.5 ${
                isScrolledHero ? "pointer-events-none" : "pointer-events-auto"
              }`}
            >
              <LiquidButton
                variant="forest"
                size="md"
                withArrow
                onClick={() => scrollTo("#landscape-intro", -40)}
              >
                Explore the Retreat
              </LiquidButton>
              <LiquidButton
                variant="outline-forest"
                size="md"
                onClick={() => openReservation("Forest Retreat")}
              >
                Reserve Your Stay
              </LiquidButton>
            </div>
          </div>

          {/* Layer 4 — Expanding Photograph Stage */}
          <ApertureReveal.Media className="bg-[#203B30]">
            <Image
              src="/images/chitwan/rivers/rapti-sauraha-wide.jpg"
              alt="Dugout canoe crossing the Rapti River below Sal forest in Chitwan, Nepal"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </ApertureReveal.Media>

          {/* Layer 5 — Final Full-Stage Caption & CTAs (with dark protective gradient) */}
          <ApertureReveal.Caption className="items-end justify-between bg-gradient-to-t from-[#182A23]/88 via-[#182A23]/48 to-transparent pb-12 pt-28 text-[#F1EBDD] md:pb-14">
            <div className="max-w-xl">
              <p className="mb-2 font-sans text-xs font-medium tracking-[0.06em] text-[#F1EBDD]/80">
                Chitwan, Nepal · Rapti Floodplain
              </p>
              <ApertureReveal.Text className="font-display text-[clamp(1.6rem,2.7cqw,2.5rem)] font-normal leading-[1.18] tracking-[-0.02em] text-[#F1EBDD]">
                Where Sal forests meet slow river currents and morning mist lifts across the Terai.
              </ApertureReveal.Text>
            </div>

            <ApertureReveal.Action className="flex flex-wrap items-center gap-3 *:!min-h-0 *:!rounded-[2px] *:!border-none *:!bg-transparent *:!p-0">
              <div className="flex flex-wrap items-center gap-3">
                <LiquidButton
                  variant="terracotta"
                  size="lg"
                  withArrow
                  onClick={() => scrollTo("#landscape-intro", -40)}
                >
                  Explore the Retreat
                </LiquidButton>
                <LiquidButton
                  variant="outline-chalk"
                  size="lg"
                  onClick={() => openReservation("Forest Retreat")}
                >
                  Reserve Your Stay
                </LiquidButton>
              </div>
            </ApertureReveal.Action>
          </ApertureReveal.Caption>

          <ApertureReveal.Hint className="font-sans text-xs tracking-[0.06em] normal-case text-[#243B30]/75">
            <span>Scroll to explore</span>
          </ApertureReveal.Hint>
        </ApertureReveal>
      </div>

      {/* Mobile Clean Immediate Layout (< 768px) */}
      <section className="bg-[#EDE7D9] px-5 pb-12 pt-28 text-[#243B30] md:hidden">
        <p className="font-sans text-xs font-medium tracking-[0.06em] text-[#A85F43]">
          Chitwan, Nepal
        </p>
        <div className="mt-2 font-display text-lg text-[#243B30]/85">
          <SwappingText align="left" />
        </div>
        <h1 className="mt-4 font-display text-[2.75rem] font-normal leading-[1.03] tracking-[-0.025em] text-[#243B30]">
          A slower way into the wild.
        </h1>
        <p className="mt-4 text-base leading-[1.6] text-[#243B30]/82">
          Discover a quieter connection with the forests, rivers and landscapes of Chitwan.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <LiquidButton
            variant="forest"
            size="md"
            withArrow
            onClick={() => scrollTo("#landscape-intro", -24)}
          >
            Explore the Retreat
          </LiquidButton>
          <LiquidButton
            variant="outline-forest"
            size="md"
            onClick={() => openReservation("Forest Retreat")}
          >
            Reserve Your Stay
          </LiquidButton>
        </div>

        <div className="relative mt-8 aspect-[4/3] w-full overflow-hidden rounded-[2px]">
          <Image
            src="/images/chitwan/rivers/rapti-sauraha-wide.jpg"
            alt="Dugout canoe crossing the Rapti River below Sal forest in Chitwan, Nepal"
            fill
            priority
            sizes="94vw"
            className="object-cover"
          />
        </div>
      </section>
    </div>
  );
}
