"use client";

import React, { useEffect, useState } from "react";
import {
  Click,
  type ClickVariant,
} from "@animate-ui/react/primitives/effects/click";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

interface ClickEffectProps {
  children?: React.ReactNode;
  scope?: React.RefObject<HTMLElement | null>;
  variant?: ClickVariant;
  color?: string;
  size?: number;
  duration?: number;
  disabled?: boolean;
}

export function ClickEffect({
  children,
  scope,
  variant = "ring",
  color = "#F1EBDD",
  size = 44,
  duration = 340,
  disabled = false,
}: ClickEffectProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || prefersReducedMotion || disabled) {
    return <>{children}</>;
  }

  if (variant === "ripple") {
    return (
      <Click
        variant="ripple"
        scope={scope}
        color={color}
        size={size}
        duration={duration}
      >
        {children}
      </Click>
    );
  }

  return (
    <Click
      variant={variant}
      scope={scope}
      color={color}
      size={size}
      duration={duration}
    >
      {children}
    </Click>
  );
}
