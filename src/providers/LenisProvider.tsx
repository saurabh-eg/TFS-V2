"use client";

import { ReactLenis, type LenisRef } from "lenis/react";
import { type ReactNode, useRef, useEffect, useState } from "react";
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
  const [mounted, setMounted] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Check for reduced motion preference after mount to avoid hydration mismatch
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    
    const timer = setTimeout(() => {
      setMounted(true);
      setPrefersReducedMotion(mediaQuery.matches);
    }, 0);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => {
      clearTimeout(timer);
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  // Scroll to top on route change
  useEffect(() => {
    if (lenisRef.current?.lenis) {
      lenisRef.current.lenis.scrollTo(0, { immediate: true });
    }
  }, [pathname]);

  // Don't render Lenis until mounted to avoid hydration mismatch
  if (!mounted) {
    return <>{children}</>;
  }

  // Always render ReactLenis but disable smooth scroll if reduced motion is preferred
  return (
    <ReactLenis
      ref={lenisRef}
      root
      options={{
        lerp: prefersReducedMotion ? 1 : 0.1, // 1 = instant, no smooth scrolling
        duration: prefersReducedMotion ? 0 : 1.2, // 0 = no animation
        smoothWheel: !prefersReducedMotion, // Disable smooth wheel if reduced motion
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
