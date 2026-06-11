"use client";

import { useState, useEffect } from "react";

/**
 * Hook to detect if user prefers reduced motion
 * Returns true if reduced motion is preferred
 */
export function useReducedMotion(): boolean {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    // Check if window is available (SSR safety)
    if (typeof window === "undefined") return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = setTimeout(() => {
      setPrefersReducedMotion(mediaQuery.matches);
    }, 0);

    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => {
      clearTimeout(timer);
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  return prefersReducedMotion;
}

/**
 * Hook to get animation config based on reduced motion preference
 * Returns reduced animations if user prefers reduced motion
 */
export function useAnimationConfig() {
  const prefersReducedMotion = useReducedMotion();

  return {
    prefersReducedMotion,
    // Viewport settings for scroll-triggered animations
    viewport: {
      once: true,
      amount: prefersReducedMotion ? 0.1 : 0.2,
      margin: "0px 0px -50px 0px",
    },
    // Transition defaults
    transition: {
      duration: prefersReducedMotion ? 0.01 : 0.6,
      ease: [0.16, 1, 0.3, 1], // smooth easing
    },
    // Stagger settings
    stagger: {
      children: prefersReducedMotion ? 0 : 0.08,
      delayChildren: prefersReducedMotion ? 0 : 0.1,
    },
  };
}

export default useReducedMotion;
