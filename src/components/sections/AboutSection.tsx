"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useInView, type Variants, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { AnimatedButton } from "@/components/ui/animated-button";
import { StatsCounter } from "@/components/sections/StatsCounter";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// ===========================================
// Animation Variants
// ===========================================

const imageVariants = {
  hidden: { opacity: 0, x: -60, scale: 0.95 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
  },
} satisfies Variants;

const contentVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
} satisfies Variants;

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
} satisfies Variants;

const badgeVariants = {
  hidden: { opacity: 0, scale: 0.5, rotate: -10 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1] as const,
      delay: 0.5,
    },
  },
} satisfies Variants;

const featureVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.4,
      ease: [0.16, 1, 0.3, 1] as const,
      delay: 0.4 + i * 0.1,
    },
  }),
} satisfies Variants;

const checkVariants = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { duration: 0.3, ease: "backOut" as const },
  },
} satisfies Variants;

// ===========================================
// About Section Component
// ===========================================

export function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });
  const prefersReducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<'mission' | 'vision'>('mission');

  return (
    <Section id="about" spacing="lg">
      <div
        ref={sectionRef}
        className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start"
      >
        {/* Left Column - Eyebrow & Title */}
        {/* Left Column - Eyebrow & Title */}
        <div>
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-4"
          >
            <span className="w-12 h-px bg-accent" />
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">
              About Tech Field Solution
            </span>
          </motion.div>

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-8 leading-tight"
          >
            Driving Innovation Through <span className="text-gold">AI & Next-Gen</span> Tech.
          </motion.h2>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <AnimatedButton href="/about" size="md">
              Explore More
            </AnimatedButton>
          </motion.div>
        </div>

        {/* Right Column - Tabs, Features, CTA */}
        <motion.div
          variants={prefersReducedMotion ? {} : contentVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Mission/Vision Tabs */}
          <motion.div variants={itemVariants} className="mb-10">
            <div className="flex gap-4 mb-6">
              <button
                onClick={() => setActiveTab('mission')}
                className={`pb-2 text-lg font-bold transition-all duration-300 border-b-2 ${activeTab === 'mission' ? 'text-accent border-accent' : 'text-muted-foreground border-transparent'}`}
              >
                Our Mission
              </button>
              <button
                onClick={() => setActiveTab('vision')}
                className={`pb-2 text-lg font-bold transition-all duration-300 border-b-2 ${activeTab === 'vision' ? 'text-accent border-accent' : 'text-muted-foreground border-transparent'}`}
              >
                Our Vision
              </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="min-h-24"
              >
                <p className="text-muted-foreground text-lg leading-relaxed">
                  {activeTab === 'mission'
                    ? "To empower businesses with transformative technology solutions, fostering growth and efficiency through innovation and excellence."
                    : "To be the leading global partner in digital transformation, recognized for our commitment to quality, integrity, and future-ready solutions."
                  }
                </p>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {features.map((feature, index) => (
              <motion.div
                key={feature}
                custom={index}
                variants={prefersReducedMotion ? {} : featureVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="flex items-center gap-2"
              >
                <div className="w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-3 h-3 text-accent" />
                </div>
                <span className="text-foreground text-sm font-medium">{feature}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Stats Counter */}
      <StatsCounter />
    </Section>
  );
}

// ===========================================
// Features Data
// ===========================================

const features = [
  "Expert team of developers, designers, and strategists",
  "Agile methodology for faster delivery and flexibility",
  "24/7 support and maintenance for all projects",
  "Proven track record with 150+ successful projects",
];

export default AboutSection;
