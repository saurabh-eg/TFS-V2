"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useInView, type Variants } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/button";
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

  return (
    <Section id="about" spacing="lg">
      <div
        ref={sectionRef}
        className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 xl:gap-28 items-center"
      >
        {/* Left Column - Image */}
        <motion.div
          variants={prefersReducedMotion ? {} : imageVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="relative"
        >
          {/* Main Image Container */}
          <motion.div
            className="relative rounded-2xl overflow-hidden"
            whileHover={prefersReducedMotion ? {} : { scale: 1.02 }}
            transition={{ duration: 0.4 }}
          >
            <div className="aspect-4/3 relative bg-secondary rounded-2xl overflow-hidden border border-white/10">
              <Image
                src="/images/about/about-img-1.webp"
                alt="About Tech Field Solution"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                className="object-cover"
              />
              {/* Subtle overlay for depth */}
              <div className="absolute inset-0 bg-background/10" />
            </div>

            {/* Decorative Border */}
            <div className="absolute -inset-3 md:-inset-4 border-2 border-accent/20 rounded-3xl -z-10" />
          </motion.div>

          {/* Experience Badge with pulse animation */}
          <motion.div
            variants={prefersReducedMotion ? {} : badgeVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 bg-accent text-background rounded-2xl p-4 md:p-6 shadow-xl shadow-accent/20"
          >
            <motion.div
              animate={prefersReducedMotion ? {} : {
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatDelay: 3,
                ease: "easeInOut",
              }}
            >
              <div className="text-3xl md:text-4xl font-heading font-bold">5+</div>
              <div className="text-xs md:text-sm font-medium whitespace-nowrap">Years of Excellence</div>
            </motion.div>
          </motion.div>

          {/* Background decoration circles */}
          <div className="absolute -top-8 -left-8 w-24 h-24 rounded-full bg-accent/5 blur-2xl -z-20" />
          <div className="absolute -bottom-12 right-12 w-32 h-32 rounded-full bg-accent/10 blur-3xl -z-20" />
        </motion.div>

        {/* Right Column - Content */}
        <motion.div
          variants={prefersReducedMotion ? {} : contentVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Eyebrow */}
          <motion.span
            variants={itemVariants}
            className="inline-block text-accent text-sm font-medium tracking-wider uppercase mb-4"
          >
            About Us
          </motion.span>

          {/* Title */}
          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6 leading-tight"
          >
            We Build Digital Products That{" "}
            <span className="text-accent">Make an Impact</span>
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-muted-foreground text-base md:text-lg leading-relaxed mb-8"
          >
            Tech Field Solution is a forward-thinking technology company dedicated
            to delivering innovative digital solutions. We combine cutting-edge
            technology with creative expertise to help businesses thrive in the
            digital landscape.
          </motion.p>

          {/* Features List with staggered animation */}
          <div className="space-y-3 md:space-y-4 mb-10">
            {features.map((feature, index) => (
              <motion.div
                key={feature}
                custom={index}
                variants={prefersReducedMotion ? {} : featureVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="flex items-start gap-3"
              >
                <motion.div
                  variants={checkVariants}
                  className="mt-0.5 shrink-0"
                >
                  <CheckCircle2 className="w-5 h-5 text-accent" />
                </motion.div>
                <span className="text-foreground text-sm md:text-base leading-relaxed">{feature}</span>
              </motion.div>
            ))}
          </div>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button asChild size="lg">
              <Link href="/about" className="group">
                Learn More About Us
                <motion.span
                  className="inline-block ml-1"
                  whileHover={{ x: 2, y: -2 }}
                  transition={{ duration: 0.2 }}
                >
                  <ArrowUpRight className="w-4 h-4" />
                </motion.span>
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/team">Meet Our Team</Link>
            </Button>
          </motion.div>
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
