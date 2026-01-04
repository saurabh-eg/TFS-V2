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
      background="gradient"
      spacing="xl"
      className="relative overflow-hidden"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Gradient Orbs */}
        <motion.div
          className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-accent/15 blur-[120px]"
          animate={prefersReducedMotion ? {} : {
            scale: [1, 1.2, 1],
            opacity: [0.15, 0.25, 0.15],
            x: [0, 30, 0],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full bg-accent/10 blur-[100px]"
          animate={prefersReducedMotion ? {} : {
            scale: [1.1, 1, 1.1],
            opacity: [0.1, 0.2, 0.1],
            x: [0, -20, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Spotlight effect */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-3xl"
          style={{
            background: "radial-gradient(ellipse at center, rgba(211, 237, 49, 0.05) 0%, transparent 70%)",
          }}
          animate={prefersReducedMotion ? {} : {
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Dot Pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.5) 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* Content */}
      <motion.div
        ref={sectionRef}
        variants={prefersReducedMotion ? {} : containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="relative z-10 max-w-4xl mx-auto text-center"
      >
        {/* Eyebrow Badge */}
        <motion.div
          variants={itemVariants}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-8"
        >
          <motion.span 
            className="w-2 h-2 rounded-full bg-accent"
            variants={prefersReducedMotion ? {} : pulseVariants}
            initial="initial"
            animate="animate"
          />
          <Sparkles className="w-4 h-4 text-accent" />
          <span className="text-accent text-sm font-medium">
            Ready to Get Started?
          </span>
        </motion.div>

        {/* Animated Heading */}
        <motion.h2 
          variants={itemVariants}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground mb-6 leading-tight"
        >
          {/* First line - animated words */}
          <span className="block">
            {headingWords.map((word, i) => (
              <motion.span
                key={word}
                custom={i}
                variants={prefersReducedMotion ? {} : wordVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="inline-block mr-3"
              >
                {word}
              </motion.span>
            ))}
          </span>
          {/* Second line - accent words */}
          <span className="block text-accent">
            {accentWords.map((word, i) => (
              <motion.span
                key={word}
                custom={i + headingWords.length}
                variants={prefersReducedMotion ? {} : wordVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="inline-block mr-3"
              >
                {word}
              </motion.span>
            ))}
          </span>
        </motion.h2>

        {/* Description */}
        <motion.p 
          variants={itemVariants}
          className="text-base md:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Have a project in mind? We'd love to hear about it. Get in touch and 
          let's discuss how we can help bring your vision to life.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div 
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          {/* Primary Button */}
          <motion.div
            variants={buttonVariants}
            initial="rest"
            whileHover="hover"
            whileTap="tap"
          >
            <Button asChild size="xl" className="min-w-48 relative overflow-hidden group">
              <Link href="/contact">
                <span className="relative z-10 flex items-center gap-2">
                  Start a Project
                  <motion.span variants={arrowVariants}>
                    <ArrowUpRight className="w-5 h-5" />
                  </motion.span>
                </span>
                {/* Button glow on hover */}
                <motion.span 
                  className="absolute inset-0 bg-white/10"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.2 }}
                />
              </Link>
            </Button>
          </motion.div>

          {/* Secondary Button */}
          <motion.div
            variants={buttonVariants}
            initial="rest"
            whileHover="hover"
            whileTap="tap"
          >
            <Button asChild variant="glass" size="xl" className="min-w-48">
              <Link href="/services">
                Explore Services
              </Link>
            </Button>
          </motion.div>
        </motion.div>

        {/* Contact Info */}
        <motion.div 
          variants={itemVariants}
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
      </motion.div>
    </Section>
  );
}

export default CTASection;
