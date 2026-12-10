"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/data/retreat";
import { SaalSiltWordmark, TopographicContour } from "@/components/ui/FieldGraphics";
import { LiquidButton } from "@/components/animations/LiquidButton";
import { useReservation } from "@/components/layout/ReservationContext";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";

export function Footer() {
  const pathname = usePathname();
  const { openReservation } = useReservation();
  const { scrollTo } = useSmoothScroll();

  return (
    <footer className="relative overflow-hidden border-t border-[#F1EBDD]/12 bg-[#182A23] text-[#F1EBDD]">
      <div className="pointer-events-none absolute right-0 top-0 w-full max-w-xl opacity-30">
        <TopographicContour stroke="#DFD5C0" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-12">
        <div className="grid gap-8 lg:grid-cols-[1.35fr_0.9fr_0.95fr_1fr] lg:gap-10">
          <div>
            <Link
              href="/"
              aria-label="Saal & Silt home"
              onClick={() => {
                if (pathname === "/") scrollTo(0);
              }}
              className="inline-block"
            >
              <SaalSiltWordmark tone="chalk" size="footer" />
            </Link>
            <p className="mt-3.5 max-w-sm text-sm leading-[1.6] text-[#F1EBDD]/78">
              A contemporary wilderness retreat concept rooted in the Sal forests,
              Rapti floodplains, grasslands, and living Tharu craft of Chitwan.
            </p>
            <div className="mt-5">
              <LiquidButton
                variant="terracotta"
                size="sm"
                withArrow
                onClick={() => openReservation("Forest Retreat")}
              >
                Reserve Your Stay
              </LiquidButton>
            </div>
          </div>

          <div>
            <p className="text-xs font-medium tracking-[0.08em] uppercase text-[#F1EBDD]/60">
              Explore
            </p>
            <ul className="mt-3 space-y-1.5 text-sm">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#F1EBDD]/80 transition-colors hover:text-[#A85F43]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-medium tracking-[0.08em] uppercase text-[#F1EBDD]/60">
              Location &amp; Contact
            </p>
            <div className="mt-3 space-y-2 text-sm text-[#F1EBDD]/80">
              <p className="text-[#F1EBDD]">
                Chitwan Buffer Zone Corridor
                <br />
                Narayani–Rapti Basin, Nepal
              </p>
              <p className="text-[13px] text-[#F1EBDD]/65">
                Concept inquiries: stay@saalandsilt.example
                <br />
                Journal notes: journal@saalandsilt.example
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs font-medium tracking-[0.08em] uppercase text-[#F1EBDD]/60">
              Dispatches
            </p>
            <ul className="mt-3 space-y-1.5 text-sm text-[#F1EBDD]/80">
              <li>
                <Link href="/landscape" className="hover:text-[#A85F43]">
                  UNESCO Site #284 notes
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#A85F43]">
                  Photography credits
                </Link>
              </li>
              <li className="pt-1 text-[13px] text-[#F1EBDD]/60">
                Instagram (@saalandsilt.concept)
              </li>
              <li className="text-[13px] text-[#F1EBDD]/60">Seasonal field letters</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 grid gap-3 border-t border-[#F1EBDD]/14 pt-5 text-xs text-[#F1EBDD]/65 sm:text-[13px] lg:grid-cols-3 lg:items-center">
          <p>© 2026 Saal &amp; Silt — Chitwan Wilderness Retreat Concept.</p>
          <div className="flex flex-wrap items-center gap-2 lg:justify-center">
            <span>Designed &amp; Developed</span>
            <a
              href="https://dxcreativestudio.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="DX Creative Studio"
              className="inline-flex items-center transition-opacity hover:opacity-85"
            >
              <Image
                src="/images/dx-studio-logo.png"
                alt="DX Studio"
                width={480}
                height={87}
                className="h-5 w-auto object-contain sm:h-6"
              />
            </a>
          </div>
          <p className="lg:text-right">
            Documentary photography sourced under Wikimedia Commons open licenses.
          </p>
        </div>
      </div>
    </footer>
  );
}
