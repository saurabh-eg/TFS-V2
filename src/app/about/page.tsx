"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { 
  ArrowUpRight, 
  Code2,
  Smartphone,
  Brain,
  Cloud,
  Palette,
  Lock,
  TrendingUp,
  CheckCircle,
  Calendar,
  Building2
} from "lucide-react";
import { Section } from "@/components/layout/Section";
import { AnimatedButton } from "@/components/ui/animated-button";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// ===========================================
// Metadata (for static export, actual metadata in layout)
// ===========================================

// ===========================================
// Animation Hook
// ===========================================

function useScrollAnimation() {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.7"],
  });
  
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [60, 0]);
  
  return { ref, opacity, y, prefersReducedMotion };
}

// ===========================================
// Hero Section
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
          <div className="relative rounded-2xl overflow-hidden aspect-[4/3] border border-white/10">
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
// What We Do Section
// ===========================================

const services = [
  {
    title: "Web Development",
    description: "Custom web applications built with modern technologies like Next.js, React, and Node.js for optimal performance and scalability.",
    href: "/services/web-development",
  },
  {
    title: "Mobile App Development",
    description: "Native and cross-platform mobile apps for iOS and Android that deliver exceptional user experiences.",
    href: "/services/mobile-apps",
  },
  {
    title: "UI/UX Design",
    description: "User-centered design that combines aesthetics with functionality to create engaging digital experiences.",
    href: "/services/ui-ux-design",
  },
  {
    title: "Cloud Solutions",
    description: "Scalable cloud infrastructure and DevOps services on AWS, Azure, and Google Cloud Platform.",
    href: "/services/cloud-services",
  },
  {
    title: "AI & Machine Learning",
    description: "Intelligent solutions powered by AI and ML to automate processes and derive insights from your data.",
    href: "/services/ai-solutions",
  },
  {
    title: "Cybersecurity",
    description: "Comprehensive security solutions to protect your digital assets and ensure compliance with industry standards.",
    href: "/services/cybersecurity",
  },
];

function WhatWeDo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  
  return (
    <Section background="secondary" spacing="sm">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12 lg:mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: prefersReducedMotion ? 0.1 : 0.6 }}
        >
          <span className="text-gold text-sm font-medium tracking-wider uppercase mb-4 block">
            // Services
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground leading-tight">
            What We <span className="text-gold">Build</span>.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mt-6 lg:mt-0"
        >
          <AnimatedButton href="/services" size="md">
            Explore More
          </AnimatedButton>
        </motion.div>
      </div>

      <div
        ref={containerRef}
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
      </div>
    </Section>
  );
}

function ServiceCard({ 
  service, 
  index, 
  prefersReducedMotion 
}: { 
  service: typeof services[0]; 
  index: number;
  prefersReducedMotion: boolean;
}) {
  const cardIndex = String(index + 1).padStart(2, "0");
  const cardRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "start 0.7"],
  });
  
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [60, 0]);

  return (
    <motion.div
      ref={cardRef}
      style={prefersReducedMotion ? {} : { opacity, y }}
      className="h-full"
    >
      <Link href={service.href} className="block h-full">
        <div className="group h-full min-h-70 bg-card-dark rounded-2xl border border-white/5 hover:border-gold/50 transition-all duration-300 relative overflow-hidden">
          {/* Card Number */}
          <div className="absolute top-0 right-0 w-16 h-16 bg-card-dark rounded-bl-2xl flex items-center justify-center z-10">
            <span className="text-gold text-sm font-medium">
              {cardIndex}.
            </span>
          </div>

          {/* Main Content Area */}
          <div className="h-full p-6 lg:p-8 flex flex-col group-hover:bg-gold rounded-2xl transition-all duration-300">
            {/* Title */}
            <h3 className="text-xl lg:text-2xl font-heading font-semibold text-foreground mb-4 mt-6 transition-colors duration-300 group-hover:text-background pr-12 min-h-14 lg:min-h-16">
              {service.title}
            </h3>

            {/* Description */}
            <p className="text-muted-foreground text-sm lg:text-base leading-relaxed grow mb-6 group-hover:text-background/80 transition-colors duration-300">
              {service.description}
            </p>

            {/* Learn More Link */}
            <div className="flex items-center gap-1 text-gold group-hover:text-background transition-colors duration-300 mt-auto">
              <span className="text-sm font-medium">Learn more</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

// ===========================================
// Company Stats Section
// ===========================================

const companyStats = [
  { value: "30+", label: "Projects Completed", icon: CheckCircle },
  { value: "15+", label: "Happy Clients", icon: Building2 },
  { value: "2", label: "Years Running", icon: Calendar },
  { value: "6", label: "Core Services", icon: Code2 },
];

function CompanyStats() {
  const { ref, opacity, y, prefersReducedMotion } = useScrollAnimation();
  
  return (
    <Section background="default" spacing="md">
      <motion.div
        ref={ref}
        style={prefersReducedMotion ? {} : { opacity, y }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {companyStats.map((stat, index) => (
          <StatCard key={stat.label} stat={stat} index={index} />
        ))}
      </motion.div>
    </Section>
  );
}

function StatCard({ stat, index }: { stat: typeof companyStats[0]; index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="text-center p-6 bg-card-dark/50 rounded-xl border border-white/5 hover:border-accent/30 transition-colors duration-300"
    >
      <motion.div
        animate={{ 
          scale: isHovered ? [1, 1.2, 1] : 1,
          rotate: isHovered ? [0, 360] : 0
        }}
        transition={{ duration: 0.6 }}
        className="w-12 h-12 mx-auto rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center mb-4"
      >
        <stat.icon className="w-6 h-6 text-accent" />
      </motion.div>
      <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
      <div className="text-sm text-muted-foreground">{stat.label}</div>
    </motion.div>
  );
}

// ===========================================
// Journey Timeline Section
// ===========================================

const journeyMilestones = [
  {
    year: "2024",
    title: "Founded",
    description: "Started with a clear mission: build software that solves real problems. Launched with our first client projects in web development and mobile apps.",
  },
  {
    year: "2025",
    title: "Service Expansion",
    description: "Added AI integration, cloud services, and security consulting to our offerings. Grew our client base across multiple industries and delivered 20+ successful projects.",
  },
  {
    year: "2026",
    title: "Quality & Scale",
    description: "Current focus: expanding our team with top talent while maintaining strict quality standards. Strengthening security practices and staying ahead in the AI era.",
  },
];

function JourneyTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });
  const prefersReducedMotion = useReducedMotion();
  
  return (
    <Section background="secondary" spacing="lg">
      <div ref={containerRef}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: prefersReducedMotion ? 0.1 : 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm font-medium tracking-wider uppercase mb-4 block">
            Our Story
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
            Two Years of <span className="text-accent">Growth</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-[15px] top-0 bottom-0 w-px bg-white/10" />

          {/* Milestones */}
          <div className="space-y-12">
            {journeyMilestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="relative pl-12"
              >
                {/* Dot */}
                <div className="absolute left-0 w-8 h-8 bg-accent/20 border-2 border-accent rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-accent rounded-full" />
                </div>

                {/* Content */}
                <div className="bg-card-dark border border-white/5 rounded-xl p-6 hover:border-accent/30 transition-colors duration-300">
                  <span className="text-accent font-bold text-lg mb-2 block">{milestone.year}</span>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{milestone.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{milestone.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

// ===========================================
// Core Values Section
// ===========================================

const coreValues = [
  {
    icon: Code2,
    title: "Quality Code",
    description: "We write clean, maintainable code that stands the test of time. No shortcuts, no technical debt.",
  },
  {
    icon: CheckCircle,
    title: "Client Success",
    description: "Your project's success is our success. We're invested in delivering solutions that actually work for your business.",
  },
  {
    icon: Brain,
    title: "Continuous Learning",
    description: "Technology evolves fast. We stay current with tools and practices that genuinely improve our work.",
  },
  {
    icon: Lock,
    title: "Security First",
    description: "Security isn't optional. We build with security in mind from day one, not as an afterthought.",
  },
];

function CoreValues() {
  const { ref, opacity, y, prefersReducedMotion } = useScrollAnimation();
  
  return (
    <Section background="default" spacing="lg">
      {/* Section Header */}
      <motion.div
        ref={ref}
        style={prefersReducedMotion ? {} : { opacity, y }}
        className="text-center mb-12"
      >
        <span className="text-gold text-sm font-medium tracking-wider uppercase mb-4 block">
          How We Work
        </span>
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
          What Guides Us
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          These aren't just words on a wall—they're how we actually work every day
        </p>
      </motion.div>

      {/* Values Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {coreValues.map((value, index) => (
          <ValueCard key={value.title} value={value} index={index} />
        ))}
      </div>
    </Section>
  );
}

function ValueCard({ value, index }: { value: typeof coreValues[0]; index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "start 0.7"],
  });
  
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [40, 0]);

  return (
    <motion.div
      ref={cardRef}
      style={prefersReducedMotion ? {} : { opacity, y }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="bg-card-dark border border-white/5 rounded-xl p-8 hover:border-accent/30 transition-colors duration-300"
    >
      <motion.div
        animate={{ 
          y: isHovered ? -8 : 0,
          rotate: isHovered ? [0, -5, 5, 0] : 0
        }}
        transition={{ duration: 0.3 }}
        className="w-14 h-14 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center mb-6"
      >
        <value.icon className="w-7 h-7 text-accent" />
      </motion.div>
      <h3 className="text-xl font-semibold text-foreground mb-3">
        {value.title}
      </h3>
      <p className="text-muted-foreground leading-relaxed">{value.description}</p>
    </motion.div>
  );
}

// ===========================================
// CTA Section
// ===========================================

function AboutCTA() {
  const { ref, opacity, y, prefersReducedMotion } = useScrollAnimation();
  
  return (
    <Section background="default" spacing="lg">
      <motion.div
        ref={ref}
        style={prefersReducedMotion ? {} : { opacity, y }}
        className="relative bg-card-dark border border-white/5 rounded-2xl p-10 md:p-16 text-center"
      >
        <div className="relative z-10">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Let's Build Something Together
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
            Have a project in mind? We'd love to hear about it. No sales pitch—just a genuine conversation about what you're trying to build.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <AnimatedButton href="/contact" size="lg">
              Get In Touch
            </AnimatedButton>
            <AnimatedButton href="/projects" size="lg" variant="outline">
              See Our Work
            </AnimatedButton>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}

// ===========================================
// Main About Page
// ===========================================

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <WhatWeDo />
      <CompanyStats />
      <JourneyTimeline />
      <CoreValues />
      <AboutCTA />
    </main>
  );
}
