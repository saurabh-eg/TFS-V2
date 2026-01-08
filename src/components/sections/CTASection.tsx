"use client";

import Link from "next/link";
import { motion, useInView, type Variants } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, Mail, Phone, Sparkles } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// ===========================================
// Animation Variants
// ===========================================

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
} satisfies Variants;

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  },
} satisfies Variants;

const wordVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: 0.1 + i * 0.08,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  }),
} satisfies Variants;

const buttonVariants = {
  rest: { scale: 1 },
  hover: {
    scale: 1.02,
    transition: { duration: 0.2, ease: "easeOut" as const },
  },
  tap: { scale: 0.98 },
} satisfies Variants;

const arrowVariants = {
  rest: { x: 0, y: 0 },
  hover: {
    x: 3,
    y: -3,
    transition: { duration: 0.2, ease: "easeOut" as const },
  },
} satisfies Variants;

const pulseVariants = {
  initial: { scale: 1, opacity: 0.5 },
  animate: {
    scale: [1, 1.2, 1],
    opacity: [0.5, 0.8, 0.5],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut" as const,
    },
  },
} satisfies Variants;

// ===========================================
// CTA Section Component
// ===========================================

export function CTASection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });
  const prefersReducedMotion = useReducedMotion();

  const headingWords = ["Let's", "Build", "Something"];
  const accentWords = ["Amazing", "Together"];

  return (
    <Section
      id="cta"
      background="secondary"
      spacing="xl"
      className="relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.03] bg-white/5"
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Main Banner */}
        <motion.div
          ref={sectionRef}
          className="bg-accent rounded-4xl md:rounded-[3rem] p-8 md:p-16 lg:p-20 shadow-2xl overflow-hidden relative group mb-16"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div
              className="absolute inset-0 bg-black/5"
            />
          </div>

          <div className="absolute -top-24 -right-24 w-64 h-64 bg-background/10 rounded-full blur-3xl group-hover:bg-background/20 transition-colors duration-500" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="text-left lg:max-w-2xl">
              <motion.div
                variants={itemVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="flex items-center gap-2 mb-6"
              >
                <div className="w-10 h-px bg-background" />
                <span className="text-background text-sm font-bold tracking-widest uppercase">
                  Work With Us
                </span>
              </motion.div>

              <motion.h2
                variants={itemVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="text-4xl md:text-5xl lg:text-7xl font-heading font-bold text-background mb-8 leading-[1.1] tracking-tighter"
              >
                Don&apos;t Miss Out <br />
                the <span className="opacity-60 italic">Future!</span>
              </motion.h2>
            </div>

            <div className="w-full lg:w-auto">
              <motion.div
                variants={itemVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Button asChild size="xl" variant="primary" className="bg-background text-foreground hover:bg-background/90 rounded-full px-10 h-16 text-lg border-none shadow-xl">
                  <Link href="/contact" className="group">
                    START A PROJECT
                    <ArrowUpRight className="ml-2 w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Contact Info Footer */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 md:gap-8 pt-8 border-t border-white/10"
        >
          <motion.a
            href={`mailto:${siteConfig.contact.email}`}
            className="flex items-center gap-3 text-muted-foreground hover:text-accent transition-colors group"
            whileHover={{ x: 2 }}
          >
            <motion.div
              className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-accent/50 transition-colors"
              whileHover={{ scale: 1.05 }}
            >
              <Mail className="w-4 h-4" />
            </motion.div>
            <span className="text-sm md:text-base">{siteConfig.contact.email}</span>
          </motion.a>

          <motion.a
            href={`tel:${siteConfig.contact.phone}`}
            className="flex items-center gap-3 text-muted-foreground hover:text-accent transition-colors group"
            whileHover={{ x: 2 }}
          >
            <motion.div
              className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-accent/50 transition-colors"
              whileHover={{ scale: 1.05 }}
            >
              <Phone className="w-4 h-4" />
            </motion.div>
            <span className="text-sm md:text-base">{siteConfig.contact.phone}</span>
          </motion.a>
        </motion.div>
      </div>
    </Section>
  );
}

export default CTASection;
