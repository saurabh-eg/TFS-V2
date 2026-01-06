"use client";

import Link from "next/link";
import { motion, useInView, type Variants } from "framer-motion";
import { useRef } from "react";
import { ChevronRight, ArrowUpRight } from "lucide-react";
import { Section } from "@/components/layout/Section";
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

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
} satisfies Variants;

// ===========================================
// Services Section Component
// ===========================================

export function ServicesSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section
      id="services"
      background="default"
      spacing="md"
    >
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12 lg:mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: prefersReducedMotion ? 0.1 : 0.6 }}
        >
          <span className="text-[var(--color-gold)] text-sm font-medium tracking-wider uppercase mb-4 block">
            // Our Services
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground leading-tight">
            Services That Drive{" "}
            <span className="text-[var(--color-gold)]">Results</span>.
          </h2>
        </motion.div>

        {/* Explore More Button - Hero style */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mt-6 lg:mt-0"
        >
          <Link
            href="/services"
            className="group inline-flex items-center relative"
          >
            {/* Orange Pill Background */}
            <span className="absolute inset-0 bg-accent rounded-full" />
            {/* Text - turns white on hover */}
            <span className="relative z-30 pl-14 md:pl-16 pr-6 md:pr-8 py-3 md:py-4 text-background font-semibold text-sm md:text-base transition-all duration-300 group-hover:text-foreground group-hover:scale-[1.02] group-hover:-translate-x-3">
              Explore More
            </span>
            {/* Dark Arrow - expands from LEFT to right, arrow stays on right */}
            <span className="absolute left-0 top-0 bottom-0 z-20 w-12 md:w-14 bg-background rounded-full flex items-center justify-end pr-3 border-2 border-accent transition-all duration-500 ease-out group-hover:w-[calc(100%-4px)] group-hover:right-[2px]">
              <ArrowUpRight className="w-5 h-5 text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </Link>
        </motion.div>
      </div>

      {/* Services Grid */}
      <motion.div
        ref={containerRef}
        variants={prefersReducedMotion ? {} : containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {services.map((service, index) => (
          <ServiceCard
            key={service.title}
            service={service}
            index={index}
            prefersReducedMotion={prefersReducedMotion}
          />
        ))}
      </motion.div>
    </Section>
  );
}

// ===========================================
// Service Card Component
// ===========================================

interface ServiceCardProps {
  service: (typeof services)[0];
  index: number;
  prefersReducedMotion: boolean;
}

function ServiceCard({ service, index, prefersReducedMotion }: ServiceCardProps) {
  const cardIndex = String(index + 1).padStart(2, "0");

  return (
    <motion.div
      variants={prefersReducedMotion ? {} : cardVariants}
      className="h-full"
    >
      <Link href={service.href} className="block h-full">
        <div className="group h-full min-h-[280px] bg-[var(--color-card-dark)] rounded-2xl border border-white/5 hover:border-[var(--color-gold)]/50 transition-all duration-300 relative overflow-hidden">
          {/* Card Number - stays dark on hover */}
          <div className="absolute top-0 right-0 w-16 h-16 bg-[var(--color-card-dark)] rounded-bl-2xl flex items-center justify-center z-10">
            <span className="text-[var(--color-gold)] text-sm font-medium">
              {cardIndex}.
            </span>
          </div>

          {/* Main Content Area - gets hover color */}
          <div className="h-full p-6 lg:p-8 flex flex-col group-hover:bg-[var(--color-gold)] rounded-2xl transition-all duration-300">
            {/* Title - fixed height for 2 lines */}
            <h3 className="text-xl lg:text-2xl font-heading font-semibold text-foreground mb-4 mt-6 transition-colors duration-300 group-hover:!text-black pr-12 min-h-[3.5rem] lg:min-h-[4rem]">
              {service.title}
            </h3>

            {/* Description */}
            <p className="text-muted-foreground text-sm lg:text-base leading-relaxed grow mb-6 group-hover:text-background/80 transition-colors duration-300">
              {service.description}
            </p>

            {/* Learn More Link */}
            <div className="flex items-center gap-1 text-[var(--color-gold)] group-hover:text-background transition-colors duration-300 mt-auto">
              <span className="text-sm font-medium">Learn more</span>
              <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

// ===========================================
// Services Data
// ===========================================

const services = [
  {
    title: "Web Development",
    description:
      "Custom web applications built with modern technologies like Next.js, React, and Node.js for optimal performance and scalability.",
    href: "/services/web-development",
  },
  {
    title: "Mobile App Development",
    description:
      "Native and cross-platform mobile apps for iOS and Android that deliver exceptional user experiences.",
    href: "/services/mobile-development",
  },
  {
    title: "UI/UX Design",
    description:
      "User-centered design that combines aesthetics with functionality to create engaging digital experiences.",
    href: "/services/ui-ux-design",
  },
  {
    title: "Cloud Solutions",
    description:
      "Scalable cloud infrastructure and DevOps services on AWS, Azure, and Google Cloud Platform.",
    href: "/services/cloud-solutions",
  },
  {
    title: "AI & Machine Learning",
    description:
      "Intelligent solutions powered by AI and ML to automate processes and derive insights from your data.",
    href: "/services/ai-ml",
  },
  {
    title: "Cybersecurity",
    description:
      "Comprehensive security solutions to protect your digital assets and ensure compliance with industry standards.",
    href: "/services/cybersecurity",
  },
];

export default ServicesSection;
