"use client";

import React from "react";
import { TextScroll } from "@/components/animations/TextScroll";

/**
 * Quiet typography-only editorial pause powered by Skiper UI Text Scroll (#31).
 */
export function StoryStatement() {
  return (
    <section className="bg-[#F1EBDD] text-[#203B30]">
      <TextScroll
        eyebrow="Field reflection"
        text="The quietest moments often become the ones we remember."
      />
    </section>
  );
}
