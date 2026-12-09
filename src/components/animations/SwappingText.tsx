"use client";

import React from "react";
import {
  SwappingText as OfficialSwappingText,
  type SwappingTextDirection,
} from "@animate-ui/react/primitives/texts/swapping";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

const DEFAULT_PHRASES = [
  "Find your stillness.",
  "Follow the river.",
  "Wake to the wild.",
] as const;

interface SwappingTextProps {
  phrases?: readonly string[];
  direction?: SwappingTextDirection;
  stagger?: number;
  duration?: number;
  align?: "left" | "center";
  className?: string;
}

export function SwappingText({
  phrases = DEFAULT_PHRASES,
  direction = "up",
  stagger = 0.04,
  duration = 2800,
  align = "left",
  className,
}: SwappingTextProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const items = [...phrases];

  if (prefersReducedMotion) {
    return <span className={cn("inline-block", className)}>{items[0]}</span>;
  }

  return (
    <span
      className={cn(
        "inline-grid overflow-hidden align-baseline",
        align === "center" ? "justify-items-center" : "justify-items-start",
        className,
      )}
    >
      {items.map((phrase) => (
        <span
          key={phrase}
          aria-hidden="true"
          className="invisible col-start-1 row-start-1 whitespace-nowrap select-none"
        >
          {phrase}
        </span>
      ))}
      <span
        className={cn(
          "col-start-1 row-start-1 whitespace-nowrap",
          align === "center" ? "flex w-full justify-center" : "inline-block",
        )}
      >
        <OfficialSwappingText
          text={items}
          direction={direction}
          stagger={stagger}
          duration={duration}
        />
      </span>
    </span>
  );
}
