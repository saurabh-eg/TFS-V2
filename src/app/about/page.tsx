"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import {
  AboutSection,
  TeamSection,
  TestimonialsSection,
  CTASection,
  FAQSection,
  StatsSection,
  TextMarquee
} from "@/components/sections";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Section } from "@/components/layout/Section";
import { AnimatedButton } from "@/components/ui/animated-button";
import Image from "next/image";
import { TrendingUp } from "lucide-react";

// ===========================================
// Hero Section (Kept as per user request)
// ===========================================

function AboutHero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section background="default" spacing="lg" className="pt-32 md:pt-40">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.1 : 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-gold text-sm font-medium tracking-wider uppercase mb-4 block">
            Est. 2024
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-tight mb-6">
            Building Digital Solutions That Drive{" "}
            <span className="text-accent">Real Results</span>
          </h1>
          <p className="text-muted-foreground text-lg leading-relaxed mb-6">
            We&apos;re a growing team of developers, designers, and strategists who believe technology should solve real problems, not create new ones.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Since 2024, we&apos;ve been helping businesses modernize their digital presence through clean code, thoughtful design, and practical solutions that actually work.
          </p>
          <div className="flex flex-wrap gap-4">
            <AnimatedButton href="/contact" size="md">
              Work With Us
            </AnimatedButton>
            <AnimatedButton href="/projects" size="md" variant="outline">
              Our Projects
            </AnimatedButton>
          </div>
        </motion.div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: prefersReducedMotion ? 0.1 : 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <div className="relative rounded-2xl overflow-hidden aspect-4/3 border border-white/10">
            <Image
              src="/images/about/about-img-1.webp"
              alt="Tech Field Solution workspace"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>

          {/* Floating Stat Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="absolute -bottom-6 -left-6 bg-card-dark border border-white/10 rounded-xl p-6 shadow-xl backdrop-blur-sm"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-accent" />
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">2 Years</div>
                <div className="text-sm text-muted-foreground">And Growing</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </Section>
  );
}

// ===========================================
// Main About Page
// ===========================================

const servicesList = [
  "Web Development",
  "Mobile Apps",
  "AI Solutions",
  "Cloud Services",
  "UI/UX Design",
  "Cybersecurity",
  "Digital Marketing",
  "E-commerce"
];

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <TextMarquee items={servicesList} speed={25} />
      <AboutSection />
      <StatsSection />
      <TeamSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
    </main>
  );
}
