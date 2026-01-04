"use client";

import Link from "next/link";
import { motion, useInView, type Variants } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, Code, Smartphone, Palette, Cloud, Bot, Shield } from "lucide-react";
import { Section, SectionHeader } from "@/components/layout/Section";
import { Card, CardContent } from "@/components/ui/card";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// ===========================================
// Animation Variants
// ===========================================

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
} satisfies Variants;

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
} satisfies Variants;

const iconVariants = {
  rest: { scale: 1, rotate: 0 },
  hover: { 
    scale: 1.1, 
    rotate: 8,
    transition: { duration: 0.25, ease: "easeOut" as const },
  },
} satisfies Variants;

const arrowVariants = {
  rest: { x: 0, y: 0 },
  hover: { 
    x: 4, 
    y: -4,
    transition: { duration: 0.2, ease: "easeOut" as const },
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
      background="secondary"
      spacing="lg"
      withPattern
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: prefersReducedMotion ? 0.1 : 0.6 }}
      >
        <SectionHeader
          eyebrow="What We Do"
          title="Services That Drive Results"
          description="We offer comprehensive digital solutions tailored to your business needs, from web development to AI integration."
        />
      </motion.div>

      {/* Services Grid - 12 Column Layout */}
      <motion.div
        ref={containerRef}
        variants={prefersReducedMotion ? {} : containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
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

      {/* View All Link */}
      <motion.div 
        className="flex justify-center mt-12 lg:mt-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-accent hover:text-accent/80 font-medium group transition-colors"
        >
          <span>View All Services</span>
          <motion.span
            className="inline-block"
            whileHover={{ x: 4, y: -4 }}
            transition={{ duration: 0.2 }}
          >
            <ArrowUpRight className="w-4 h-4" />
          </motion.span>
        </Link>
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
  const Icon = service.icon;

  return (
    <motion.div
      variants={prefersReducedMotion ? {} : cardVariants}
      className="h-full"
    >
      <Link href={service.href} className="block h-full">
        <motion.div
          initial="rest"
          whileHover="hover"
          animate="rest"
          className="h-full"
        >
          <Card
            variant="interactive"
            padding="lg"
            className="h-full min-h-72 flex flex-col group relative overflow-hidden"
          >
            {/* Hover gradient overlay */}
            <motion.div
              className="absolute inset-0 bg-linear-to-br from-accent/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
            />

            <CardContent className="flex flex-col h-full relative z-10">
              {/* Icon with hover animation */}
              <motion.div
                className="w-14 h-14 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-6"
                variants={iconVariants}
              >
                <Icon className="w-6 h-6 text-accent" />
              </motion.div>

              {/* Title */}
              <h3 className="text-xl font-heading font-semibold text-foreground mb-3 group-hover:text-accent transition-colors duration-200">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-muted-foreground text-sm leading-relaxed grow mb-6">
                {service.description}
              </p>

              {/* Arrow Link */}
              <div className="flex items-center gap-2 text-accent mt-auto">
                <span className="text-sm font-medium">Learn More</span>
                <motion.span variants={arrowVariants}>
                  <ArrowUpRight className="w-4 h-4" />
                </motion.span>
              </div>
            </CardContent>

            {/* Bottom accent line on hover */}
            <motion.div 
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent origin-left"
              initial={{ scaleX: 0 }}
              whileHover={{ scaleX: 1 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            />
          </Card>
        </motion.div>
      </Link>
    </motion.div>
  );
}

// ===========================================
// Services Data
// ===========================================

const services = [
  {
    icon: Code,
    title: "Web Development",
    description:
      "Custom web applications built with modern technologies like Next.js, React, and Node.js for optimal performance and scalability.",
    href: "/services/web-development",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description:
      "Native and cross-platform mobile apps for iOS and Android that deliver exceptional user experiences.",
    href: "/services/mobile-development",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description:
      "User-centered design that combines aesthetics with functionality to create engaging digital experiences.",
    href: "/services/ui-ux-design",
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    description:
      "Scalable cloud infrastructure and DevOps services on AWS, Azure, and Google Cloud Platform.",
    href: "/services/cloud-solutions",
  },
  {
    icon: Bot,
    title: "AI & Machine Learning",
    description:
      "Intelligent solutions powered by AI and ML to automate processes and derive insights from your data.",
    href: "/services/ai-ml",
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description:
      "Comprehensive security solutions to protect your digital assets and ensure compliance with industry standards.",
    href: "/services/cybersecurity",
  },
];

export default ServicesSection;
