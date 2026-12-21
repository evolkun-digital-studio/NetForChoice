"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Client-only Lenis smooth scrolling. Skipped for prefers-reduced-motion.
 * Scrollable overlays (chat history, mobile menu, language sheet) opt out with `data-lenis-prevent`.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.1,
      // Matches `scroll-padding-top: 88px` so in-page links land below the fixed header.
      anchors: { offset: -88 },
    });
    return () => lenis.destroy();
  }, []);
  return null;
}
