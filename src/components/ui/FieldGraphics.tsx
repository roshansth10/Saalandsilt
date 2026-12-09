import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface SaalSiltWordmarkProps {
  tone?: "forest" | "chalk";
  size?: "nav" | "footer";
  showSubtitle?: boolean;
  className?: string;
}

/**
 * Resort emblem & wordmark ("Saal and Silt RESORT") rendered from the trimmed transparent PNG
 * with a clean warm-chalk plate when positioned over dark surfaces.
 */
export function SaalSiltWordmark({
  tone = "forest",
  size = "nav",
  showSubtitle = false,
  className,
}: SaalSiltWordmarkProps) {
  const isFooter = size === "footer";
  const isDarkSurface = tone === "chalk" || isFooter;
  const subClass = tone === "chalk" ? "text-[#F1EBDD]/75" : "text-[#243B30]/75";

  return (
    <span className={cn("inline-flex flex-col items-start leading-none select-none", className)}>
      <span
        className={cn(
          "inline-flex items-center justify-center transition-colors duration-300",
          isFooter
            ? "rounded-[3px] bg-[#F1EBDD] px-4 py-2.5"
            : isDarkSurface
              ? "rounded-[3px] bg-[#F1EBDD]/95 px-2.5 py-1 shadow-xs"
              : "",
        )}
      >
        <Image
          src="/images/saal-silt-logo.png"
          alt="Saal and Silt Resort"
          width={1381}
          height={704}
          priority
          className={cn(
            "w-auto object-contain",
            isFooter
              ? "h-[76px] sm:h-[84px]"
              : isDarkSurface
                ? "h-[40px] sm:h-[44px]"
                : "h-[46px] sm:h-[50px]",
          )}
        />
      </span>
      {showSubtitle ? (
        <span className={cn("mt-2 font-sans text-xs tracking-[0.06em]", subClass)}>
          Chitwan, Nepal
        </span>
      ) : null}
    </span>
  );
}

export function EditorialEyebrow({
  children,
  tone = "terracotta",
  className,
}: {
  children: React.ReactNode;
  tone?: "forest" | "chalk" | "terracotta";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "font-sans text-[12px] font-medium tracking-[0.06em]",
        tone === "chalk"
          ? "text-[#F1EBDD]/78"
          : tone === "forest"
            ? "text-[#243B30]/75"
            : "text-[#A85F43]",
        className,
      )}
    >
      {children}
    </p>
  );
}

export function TopographicContour({
  className,
  stroke = "currentColor",
}: {
  className?: string;
  stroke?: string;
}) {
  return (
    <svg
      viewBox="0 0 420 120"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      <path
        d="M-10 86C52 52 108 98 168 62C228 26 276 74 338 44C376 26 404 34 430 48"
        stroke={stroke}
        strokeWidth="1"
        strokeOpacity="0.22"
      />
      <path
        d="M-10 102C60 72 118 112 184 78C242 48 292 88 354 62C384 50 408 55 430 66"
        stroke={stroke}
        strokeWidth="1"
        strokeOpacity="0.14"
      />
    </svg>
  );
}
