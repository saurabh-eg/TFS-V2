"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { AnimatedButton } from "@/components/ui/animated-button";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// ===========================================
// Services Data
// ===========================================

const services = [
  {
    slug: "web-development",
    image: "/images/services/web-development.png",
    number: "001",
    title: "Web Development",
    shortDesc: "Custom web applications built with modern technologies for optimal performance.",
    description: "We build fast, secure, and scalable web applications using cutting-edge technologies like Next.js, React, and Node.js.",
  },
  {
    slug: "mobile-apps",
    image: "/images/services/mobile-apps.png",
    number: "002",
    title: "Mobile App Development",
    shortDesc: "Native and cross-platform mobile apps that users love.",
    description: "Create powerful mobile experiences with our expert development team using React Native and native technologies.",
  },
  {
    slug: "ai-solutions",
    image: "/images/services/ai-solutions.png",
    number: "003",
    title: "AI & Machine Learning",
    shortDesc: "Intelligent solutions that transform data into actionable insights.",
    description: "Harness the power of artificial intelligence to automate processes and gain competitive advantages.",
  },
  {
    slug: "cloud-services",
    image: "/images/services/cloud-services.png",
    number: "004",
    title: "Cloud Solutions",
    shortDesc: "Scalable cloud infrastructure and DevOps practices.",
    description: "Modernize your infrastructure with cloud expertise on AWS, Azure, and Google Cloud Platform.",
  },
  {
    slug: "ui-ux-design",
    image: "/images/services/ui-ux-design.png",
    number: "005",
    title: "UI/UX Design",
    shortDesc: "Beautiful, intuitive designs that delight users.",
    description: "Create exceptional user experiences with designs that drive conversions and engagement.",
  },
  {
    slug: "cybersecurity",
    image: "/images/services/cybersecurity.png",
    number: "006",
    title: "Cybersecurity",
    shortDesc: "Protect your digital assets with enterprise-grade security.",
    description: "Safeguard your business with comprehensive security solutions against evolving threats.",
  },
];

// ===========================================
// Hero Section
// ===========================================

function ServicesHero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section background="default" spacing="lg" className="pt-32 md:pt-40 pb-16 md:pb-24 relative overflow-hidden">
      {/* Background Glow Effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold/10 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-orange/10 rounded-full blur-3xl translate-x-1/2" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReducedMotion ? 0.1 : 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="text-center max-w-5xl mx-auto relative z-10"
      >
        {/* Main Headline */}
        <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-heading font-bold text-foreground leading-[1.05] mb-8">
          Our{" "}
          <span className="relative inline-block">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-orange to-gold">
              Services
            </span>
            {/* Animated Underline */}
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-gold to-orange origin-left rounded-full"
            />
          </span>
        </h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-muted-foreground text-lg md:text-xl lg:text-2xl leading-relaxed max-w-3xl mx-auto"
        >
          Transforming ideas into powerful digital solutions that drive growth,
          innovation, and measurable business success.
        </motion.p>
      </motion.div>
    </Section>
  );
}

// ===========================================
// Service Row Component (Scroll-Controlled)
// ===========================================

interface ServiceRowProps {
  service: typeof services[0];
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

          {/* Top-to-Bottom Sweep Animation - Golden Background on Hover */}
          <div className="absolute inset-0 bg-gold rounded-2xl origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-700 ease-out" />

          {/* Left Accent Bar */}
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-gold/30 group-hover:bg-gold transition-colors duration-300 rounded-l-2xl" />

          {/* Content Container */}
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center gap-6">

            {/* Number + Image Group */}
            <div className="flex items-center gap-5 lg:w-72">
              {/* Large Number */}
              <span className="text-gold text-4xl md:text-5xl lg:text-6xl font-heading font-bold tracking-tight opacity-80 group-hover:opacity-100 group-hover:text-black transition-all duration-300">
                {service.number}.
              </span>

              {/* Image Box */}
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden relative">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
            </div>

            {/* Title & Description */}
            <div className="flex-1 min-w-0">
              <h3 className="text-xl md:text-2xl lg:text-3xl font-heading font-semibold text-gold group-hover:text-black transition-colors duration-300 mb-2">
                {service.title}
              </h3>
              <p className="text-white/80 text-sm md:text-base leading-relaxed max-w-xl group-hover:text-black transition-colors duration-300">
                {service.shortDesc}
              </p>
            </div>

            {/* Arrow Button */}
            <div className="flex items-center lg:w-20">
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-full border-2 border-gold/40 flex items-center justify-center group-hover:border-black group-hover:bg-black transition-all duration-300">
                <ArrowRight className="w-5 h-5 md:w-6 md:h-6 text-gold group-hover:text-white group-hover:translate-x-1 transition-all duration-300" />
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

function ServicesList() {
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
              {services.length} Services
            </span>
          </div>
        </div>

        {/* Service Rows */}
        <div>
          {services.map((service, index) => (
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
        className="relative bg-[#0a0f1a] border border-white/5 rounded-3xl p-10 md:p-16 text-center overflow-hidden"
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgba(229,185,65,0.3) 1px, transparent 0)`,
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        {/* Glow Effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-gold/10 rounded-full blur-3xl -translate-y-1/2" />

        <div className="relative z-10">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            Ready to Get <span className="text-gold">Started</span>?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-10">
            Let&apos;s discuss how our services can help transform your business.
            Schedule a free consultation today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <AnimatedButton href="/contact" size="lg">
              Start a Project
            </AnimatedButton>
            <AnimatedButton href="/projects" size="lg" variant="outline">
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

export default function ServicesPage() {
  return (
    <main>
      <ServicesHero />
      <ServicesList />
      <ServicesCTA />
    </main>
  );
}

// Export services data for use in other components
export { services };
