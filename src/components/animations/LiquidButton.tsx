"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LiquidButton as OfficialLiquidButton } from "@/components/animate-ui/buttons/liquid";
import { cn } from "@/lib/utils";

type LiquidVariant =
  | "forest"
  | "terracotta"
  | "chalk"
  | "outline-forest"
  | "outline-chalk";

const VARIANT_CLASSES: Record<LiquidVariant, string> = {
  forest:
    "border border-[#203B30] text-[#F1EBDD] [--liquid-button-background-color:#203B30] [--liquid-button-color:#A85F43] hover:border-[#A85F43] hover:text-[#F1EBDD]",
  terracotta:
    "border border-[#A85F43] text-[#F1EBDD] [--liquid-button-background-color:#A85F43] [--liquid-button-color:#203B30] hover:border-[#203B30] hover:text-[#F1EBDD]",
  chalk:
    "border border-[#F1EBDD] text-[#203B30] [--liquid-button-background-color:#F1EBDD] [--liquid-button-color:#A85F43] hover:border-[#A85F43] hover:text-[#F1EBDD]",
  "outline-forest":
    "border border-[#203B30]/35 text-[#203B30] [--liquid-button-background-color:transparent] [--liquid-button-color:#203B30] hover:border-[#203B30] hover:text-[#F1EBDD]",
  "outline-chalk":
    "border border-[#F1EBDD]/50 text-[#F1EBDD] [--liquid-button-background-color:transparent] [--liquid-button-color:#F1EBDD] hover:border-[#F1EBDD] hover:text-[#203B30]",
};

const SIZE_CLASSES = {
  sm: "h-9 px-4 text-[14px] font-semibold tracking-[0.01em]",
  md: "h-11 px-6 text-[14px] font-semibold tracking-[0.01em]",
  lg: "h-12 px-7 text-[15px] font-semibold tracking-[0.01em]",
};

interface RetreatLiquidButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: LiquidVariant;
  size?: "sm" | "md" | "lg";
  withArrow?: boolean;
  className?: string;
  ariaLabel?: string;
  disabled?: boolean;
}

export function LiquidButton({
  children,
  href,
  onClick,
  type = "button",
  variant = "forest",
  size = "md",
  withArrow = false,
  className,
  ariaLabel,
  disabled = false,
}: RetreatLiquidButtonProps) {
  const baseClassName = cn(
    "group inline-flex cursor-pointer items-center justify-center gap-2 rounded-[2px] font-sans transition-colors duration-300",
    SIZE_CLASSES[size],
    VARIANT_CLASSES[variant],
    className,
  );

  const inner = (
    <>
      <span>{children}</span>
      {withArrow ? (
        <ArrowUpRight
          size={15}
          strokeWidth={1.75}
          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      ) : null}
    </>
  );

  if (href) {
    return (
      <OfficialLiquidButton
        asChild
        fillHeight="2px"
        hoverScale={1.01}
        tapScale={0.98}
        className={baseClassName}
      >
        <Link href={href} aria-label={ariaLabel} onClick={onClick}>
          {inner}
        </Link>
      </OfficialLiquidButton>
    );
  }

  return (
    <OfficialLiquidButton
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      fillHeight="2px"
      hoverScale={1.01}
      tapScale={0.98}
      className={baseClassName}
    >
      {inner}
    </OfficialLiquidButton>
  );
}
