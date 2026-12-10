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
 * Resort logo ("Saal and Silt") switching cleanly between dark-on-light and light-on-dark
 * cropped transparent PNG variants with zero background box or extra padding.
 */
export function SaalSiltWordmark({
  tone = "forest",
  size = "nav",
  showSubtitle = false,
  className,
}: SaalSiltWordmarkProps) {
  const isFooter = size === "footer";
  const isLightLogo = tone === "chalk" || isFooter;
  const subClass = tone === "chalk" ? "text-[#F1EBDD]/75" : "text-[#243B30]/75";

  return (
    <span className={cn("inline-flex flex-col items-start leading-none select-none", className)}>
      <Image
        src={isLightLogo ? "/images/saalsilt-footer-logo.png" : "/images/saalsilt-logo.png"}
        alt="Saal & Silt"
        width={800}
        height={isLightLogo ? 419 : 407}
        priority
        className={cn(
          "w-auto object-contain",
          isLightLogo && "mix-blend-lighten",
          isFooter ? "h-16 sm:h-20" : "h-12",
        )}
      />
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
