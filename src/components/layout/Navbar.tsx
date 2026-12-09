"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/data/retreat";
import { SaalSiltWordmark } from "@/components/ui/FieldGraphics";
import { LiquidButton } from "@/components/animations/LiquidButton";
import { useReservation } from "@/components/layout/ReservationContext";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";
import { cn } from "@/lib/utils";

type NavTheme = "light-transparent" | "light-scrolled" | "dark-transparent" | "dark-scrolled";

export function Navbar() {
  const pathname = usePathname();
  const { openReservation } = useReservation();
  const { stop, start, scrollTo } = useSmoothScroll();
  const [navTheme, setNavTheme] = useState<NavTheme>("light-transparent");
  const [mobileOpen, setMobileOpen] = useState(false);

  const isDarkHeroRoute =
    pathname.startsWith("/experiences") ||
    pathname.startsWith("/landscape") ||
    pathname.startsWith("/gallery");

  useEffect(() => {
    const updateNavTheme = () => {
      const y = window.scrollY;
      const vh = window.innerHeight || 800;

      if (isDarkHeroRoute) {
        setNavTheme(y > 40 ? "dark-scrolled" : "dark-transparent");
        return;
      }

      if (pathname === "/") {
        // When inside the expanded Hero aperture photograph on desktop
        if (window.innerWidth >= 768 && y > vh * 0.45 && y < vh * 2.15) {
          setNavTheme("dark-scrolled");
          return;
        }
        setNavTheme(y > 32 ? "light-scrolled" : "light-transparent");
        return;
      }

      setNavTheme(y > 32 ? "light-scrolled" : "light-transparent");
    };

    updateNavTheme();
    window.addEventListener("scroll", updateNavTheme, { passive: true });
    window.addEventListener("resize", updateNavTheme);
    return () => {
      window.removeEventListener("scroll", updateNavTheme);
      window.removeEventListener("resize", updateNavTheme);
    };
  }, [pathname, isDarkHeroRoute]);

  useEffect(() => {
    setMobileOpen(false);
    start();
  }, [pathname, start]);

  useEffect(() => {
    if (!mobileOpen) return;
    stop();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        start();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      start();
    };
  }, [mobileOpen, stop, start]);

  const isDarkInk = navTheme === "dark-transparent" || navTheme === "dark-scrolled";

  const headerClass = cn(
    "fixed inset-x-0 top-0 z-50 transition-colors duration-400",
    navTheme === "light-transparent" && "bg-transparent",
    navTheme === "light-scrolled" &&
      "border-b border-[#203B30]/10 bg-[#F1EBDD]/90 backdrop-blur-md",
    navTheme === "dark-transparent" && "bg-transparent",
    navTheme === "dark-scrolled" &&
      "border-b border-[#F1EBDD]/10 bg-[#182A23]/84 backdrop-blur-md",
  );

  return (
    <>
      <header className={headerClass}>
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-5 lg:px-8"
        >
          <Link
            href="/"
            aria-label="Saal & Silt home"
            onClick={() => {
              setMobileOpen(false);
              if (pathname === "/") scrollTo(0);
            }}
            className="inline-flex shrink-0 items-center"
          >
            <SaalSiltWordmark tone={isDarkInk ? "chalk" : "forest"} size="nav" />
          </Link>

          <div className="hidden items-center gap-7 lg:flex xl:gap-8">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "group relative py-1 font-sans text-[14px] font-medium transition-colors",
                    isActive
                      ? "text-[#A85F43]"
                      : isDarkInk
                        ? "text-[#F1EBDD]/85 hover:text-[#F1EBDD]"
                        : "text-[#243B30]/80 hover:text-[#243B30]",
                  )}
                >
                  <span>{item.label}</span>
                  <span
                    className={cn(
                      "absolute inset-x-0 -bottom-0.5 h-px origin-left bg-[#A85F43] transition-transform duration-300",
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                    )}
                  />
                </Link>
              );
            })}
          </div>

          <div className="hidden items-center lg:flex">
            <LiquidButton
              size="sm"
              variant={isDarkInk ? "terracotta" : "forest"}
              onClick={() => openReservation("Forest Retreat")}
            >
              Reserve Your Stay
            </LiquidButton>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className={cn(
              "inline-flex size-10 cursor-pointer items-center justify-center rounded-[2px] border transition-colors lg:hidden",
              isDarkInk
                ? "border-[#F1EBDD]/25 text-[#F1EBDD] hover:border-[#A85F43]"
                : "border-[#243B30]/25 text-[#243B30] hover:border-[#A85F43]",
            )}
          >
            {mobileOpen ? <X size={18} strokeWidth={1.6} /> : <Menu size={18} strokeWidth={1.6} />}
          </button>
        </nav>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#F1EBDD] px-6 pb-8 pt-24 text-[#203B30] lg:hidden"
          >
            <div className="border-t border-[#203B30]/14 pt-4">
              {NAV_LINKS.map((item, idx) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + idx * 0.04, duration: 0.32 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex items-baseline justify-between border-b border-[#203B30]/12 py-3.5",
                        isActive ? "text-[#A85F43]" : "text-[#203B30]",
                      )}
                    >
                      <span className="font-display text-3xl font-normal">
                        {item.label}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <div className="space-y-4 pt-6">
              <LiquidButton
                size="lg"
                variant="forest"
                withArrow
                className="w-full"
                onClick={() => {
                  setMobileOpen(false);
                  openReservation("Forest Retreat");
                }}
              >
                Reserve Your Stay
              </LiquidButton>
              <p className="text-center text-sm text-[#545D53]">Chitwan, Nepal</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
