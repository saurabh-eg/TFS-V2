"use client";

import { ReactLenis, type LenisRef } from "lenis/react";
import { type ReactNode, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";

interface LenisProviderProps {
  children: ReactNode;
}

/**
 * LenisProvider Component
 * Provides smooth scrolling throughout the application
 * Replaces: ScrollSmoother from GSAP
 *
 * Features:
 * - Smooth scrolling with inertia
 * - Scroll to top on route change
 * - Touch device support
 * - Respects user's reduced motion preference
 */
export function LenisProvider({ children }: LenisProviderProps) {
  const lenisRef = useRef<LenisRef>(null);
  const pathname = usePathname();

  // Scroll to top on route change
  useEffect(() => {
    if (lenisRef.current?.lenis) {
      lenisRef.current.lenis.scrollTo(0, { immediate: true });
    }
  }, [pathname]);

  // Check for reduced motion preference
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion) {
    return <>{children}</>;
  }

  return (
    <ReactLenis
      ref={lenisRef}
      root
      options={{
        lerp: 0.1, // Linear interpolation (0-1), lower = smoother
        duration: 1.2, // Duration of scroll animation
        smoothWheel: true, // Enable smooth wheel scrolling
        wheelMultiplier: 1, // Wheel scroll speed multiplier
        touchMultiplier: 2, // Touch scroll speed multiplier
        infinite: false, // Infinite scrolling
        orientation: "vertical", // Scroll orientation
        gestureOrientation: "vertical", // Gesture orientation
      }}
    >
      {children}
    </ReactLenis>
  );
}

export default LenisProvider;
