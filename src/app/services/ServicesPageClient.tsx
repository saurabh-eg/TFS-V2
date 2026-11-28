"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "@/components/icons";
import { Section } from "@/components/layout/Section";
import { AnimatedButton } from "@/components/ui/animated-button";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// ===========================================
// Services Data
// ===========================================

/** What a row on /services needs. Built on the server from src/content/services.ts. */
export interface ServiceListItem {
  slug: string;
  image: string;
  number: string;
  title: string;
  shortDesc: string;
  description: string;
}

// ===========================================
// Hero Section - Clean Minimal Design
// ===========================================

function ServicesHero() {
  return (
    <Section background="default" spacing="lg" className="pt-32 md:pt-44 pb-20 md:pb-32">
      <div className="text-center max-w-4xl mx-auto">
        {/* Main headline: plain text, visible at first paint (it is the page's LCP element) */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold leading-tight mb-6 text-white">
          Software Development Services for Growing Businesses
        </h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-white/60 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto"
        >
          We deliver technology solutions that make a real difference.
          Our expertise spans across web, mobile, cloud, and AI development.
        </motion.p>
      </div>
    </Section>
  );
}

// ===========================================
// Service Row Component (Scroll-Controlled)
// ===========================================

interface ServiceRowProps {
  service: ServiceListItem;
  index: number;
}

function ServiceRow({ service, index }: ServiceRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "start 0.6"],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [80, 0]);

  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={rowRef}
      style={prefersReducedMotion ? {} : { opacity, y }}
      className="mb-4"
    >
      <Link href={`/services/${service.slug}`} className="block group">
        <div className={`relative rounded-2xl border border-white/10 p-6 md:p-8 overflow-hidden transition-shadow duration-500 ${isEven ? 'bg-[#0a0f1a]' : 'bg-[#0d1320]'} hover:shadow-lg hover:shadow-gold/5`}>

          {/* Top-to-Bottom Sweep Animation - Golden Background (First card has default hover) */}
          <div className={`absolute inset-0 bg-gold rounded-2xl origin-top transition-transform duration-700 ease-out ${index === 0 ? 'scale-y-100' : 'scale-y-0 group-hover:scale-y-100'}`} />

          {/* Left Accent Bar */}
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-gold/30 group-hover:bg-gold transition-colors duration-300 rounded-l-2xl" />

          {/* Content Container */}
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center gap-6">

            {/* Number + Image Group */}
            <div className="flex items-center gap-5 lg:w-72">
              {/* Large Number */}
              <span className={`text-4xl md:text-5xl lg:text-6xl font-heading font-bold tracking-tight transition-all duration-300 ${index === 0 ? 'text-black opacity-100' : 'text-gold opacity-80 group-hover:opacity-100 group-hover:text-black'}`}>
                {service.number}.
              </span>

              {/* Image Box */}
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden relative">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="80px"
                  unoptimized={service.image.startsWith("http")}
                  className="object-cover"
                />
              </div>
            </div>

            {/* Title & Description */}
            <div className="flex-1 min-w-0">
              <h3 className={`text-xl md:text-2xl lg:text-3xl font-heading font-semibold transition-colors duration-300 mb-2 ${index === 0 ? 'text-black' : 'text-white group-hover:text-black'}`}>
                {service.title}
              </h3>
              <p className={`text-sm md:text-base leading-relaxed max-w-xl transition-colors duration-300 ${index === 0 ? 'text-black/70' : 'text-white/80 group-hover:text-black'}`}>
                {service.shortDesc}
              </p>
            </div>

            {/* Arrow Button */}
            <div className="flex items-center lg:w-20">
              <div className={`w-12 h-12 md:w-14 md:h-14 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${index === 0 ? 'border-black bg-black' : 'border-gold/40 group-hover:border-black group-hover:bg-black'}`}>
                <ArrowRight className={`w-5 h-5 md:w-6 md:h-6 transition-all duration-300 ${index === 0 ? 'text-white' : 'text-gold group-hover:text-white group-hover:translate-x-1'}`} />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

// ===========================================
// Services List Section
// ===========================================

function ServicesList({ items }: { items: ServiceListItem[] }) {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <Section background="default" spacing="none" className="pb-20 md:pb-32">
      <div ref={containerRef}>
        {/* Section Header */}
        <div className="border-b border-white/10 pb-6 mb-2">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground text-sm uppercase tracking-wider">
              Our Services
            </span>
            <span className="text-muted-foreground text-sm">
              {items.length} Services
            </span>
          </div>
        </div>

        {/* Service Rows */}
        <div>
          {items.map((service, index) => (
            <ServiceRow
              key={service.slug}
              service={service}
              index={index}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}

// ===========================================
// CTA Section
// ===========================================

function ServicesCTA() {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.7"],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [60, 0]);

  return (
    <Section background="secondary" spacing="lg">
      <motion.div
        ref={ref}
        style={prefersReducedMotion ? {} : { opacity, y }}
        className="relative bg-transparent text-center"
      >
        <div className="relative z-10">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            Ready to Get <span className="text-gold">Started</span>?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-10">
            Let&apos;s discuss how our services can help transform your business.
            Schedule a free consultation today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <AnimatedButton href="/contact" size="md">
              Start a Project
            </AnimatedButton>
            <AnimatedButton href="/projects" size="md" variant="outline">
              View Our Work
            </AnimatedButton>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}

// ===========================================
// Main Services Page
// ===========================================

/** Client part of /services (scroll animations). */
export function ServicesPageClient({ items }: { items: ServiceListItem[] }) {
  const serviceItems = items;

  return (
    <main>
      <ServicesHero />
      <ServicesList items={serviceItems} />
      <ServicesCTA />
    </main>
  );
}
