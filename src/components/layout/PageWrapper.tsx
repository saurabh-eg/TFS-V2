"use client";

import { motion } from "framer-motion";
import { pageTransitionVariants } from "@/lib/constants/animations";
import { cn } from "@/lib/utils";
import { type ReactNode } from "react";

interface PageWrapperProps {
  children: ReactNode;
  className?: string;
}

/**
 * PageWrapper Component
 * Wraps page content with smooth enter/exit animations
 * Should be used in each page component for consistent transitions
 *
 * @example
 * export default function AboutPage() {
 *   return (
 *     <PageWrapper>
 *       <HeroSection />
 *       <AboutSection />
 *     </PageWrapper>
 *   );
 * }
 */
export function PageWrapper({ children, className }: PageWrapperProps) {
  return (
    <motion.main
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageTransitionVariants}
      className={cn("min-h-screen", className)}
    >
      {children}
    </motion.main>
  );
}

export default PageWrapper;
