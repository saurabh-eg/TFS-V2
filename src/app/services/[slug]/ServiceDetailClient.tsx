"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Plus,
  Minus,
  Code2,
  Smartphone,
  Brain,
  Cloud,
  Palette,
  Shield
} from "lucide-react";
import { Section } from "@/components/layout/Section";
import { AnimatedButton } from "@/components/ui/animated-button";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// ===========================================
// Types
// ===========================================

interface ServiceFeature {
  title: string;
  description: string;
}

interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

interface FAQ {
  question: string;
  answer: string;
}

interface ServiceData {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  heroImage: string;
  features: ServiceFeature[];
  technologies: string[];
  process: ProcessStep[];
  faqs: FAQ[];
}

interface ServiceDetailClientProps {
  service: ServiceData;
}

// ===========================================
// Icon Map
// ===========================================

const iconMap: Record<string, typeof Code2> = {
  "web-development": Code2,
  "mobile-development": Smartphone,
  "ai-machine-learning": Brain,
  "cloud-solutions": Cloud,
  "ui-ux-design": Palette,
  "cybersecurity": Shield,
};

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
// Hero Section - Premium Design
// ===========================================

function ServiceHero({ service }: { service: ServiceData }) {
  const prefersReducedMotion = useReducedMotion();

  // Split subtitle into words for staggered animation
  const titleWords = service.subtitle.split(" ");

  return (
    <Section background="default" spacing="lg" className="pt-32 md:pt-40 pb-16 md:pb-24">
      <div className="max-w-5xl">
        {/* Back Link */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-white/50 hover:text-gold transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">All Services</span>
          </Link>
        </motion.div>

        {/* Service Label */}
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-block text-gold text-sm font-medium tracking-wider uppercase mb-6"
        >
          {service.title}
        </motion.span>

        {/* Animated Title - Word by Word */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-heading font-bold leading-[1.1] mb-8">
          {titleWords.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                duration: prefersReducedMotion ? 0.1 : 0.6,
                delay: prefersReducedMotion ? 0 : 0.15 + i * 0.08,
                ease: [0.16, 1, 0.3, 1]
              }}
              className="inline-block mr-3 md:mr-4 text-white"
            >
              {word}
            </motion.span>
          ))}
        </h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-white/60 text-lg md:text-xl leading-relaxed max-w-3xl mb-10"
        >
          {service.description}
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-wrap gap-4"
        >
          <AnimatedButton href="/contact" size="md">
            Get Started
          </AnimatedButton>
          <AnimatedButton href="#process" size="md" variant="outline">
            Our Process
          </AnimatedButton>
        </motion.div>
      </div>
    </Section>
  );
}

// ===========================================
// Features Section
// ===========================================

function FeaturesSection({ features }: { features: ServiceFeature[] }) {
  const { ref, opacity, y, prefersReducedMotion } = useScrollAnimation();

  return (
    <Section background="secondary" spacing="none" className="pb-16 md:pb-24">
      <motion.div
        ref={ref}
        style={prefersReducedMotion ? {} : { opacity, y }}
        className="text-center mb-12 lg:mb-16"
      >
        <span className="text-gold text-sm font-medium tracking-wider uppercase mb-4 block">
          What We Offer
        </span>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground">
          Key <span className="text-accent">Features</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {features.map((feature, index) => (
          <FeatureCard key={feature.title} feature={feature} index={index} />
        ))}
      </div>
    </Section>
  );
}

function FeatureCard({ feature, index }: { feature: ServiceFeature; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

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
      className="group relative bg-transparent rounded-2xl p-8 overflow-hidden transition-all duration-300 hover:scale-[1.02]"
    >
      {/* Gold background - first card has default hover, others sweep on hover */}
      <span className={`absolute inset-0 bg-gold rounded-2xl transition-transform duration-500 ease-out origin-bottom ${index === 0 ? 'scale-y-100' : 'scale-y-0 group-hover:scale-y-100'
        }`} />

      <div className="relative z-10">
        {/* Checkmark Icon - simple, no border */}
        <CheckCircle2 className={`w-8 h-8 mb-5 transition-colors duration-300 ${index === 0 ? 'text-black' : 'text-gold group-hover:text-black'
          }`} />
        <h3 className={`text-xl font-heading font-semibold mb-3 transition-colors duration-300 ${index === 0 ? 'text-black' : 'text-white group-hover:text-black'
          }`}>
          {feature.title}
        </h3>
        <p className={`leading-relaxed transition-colors duration-300 ${index === 0 ? 'text-black/70' : 'text-white/70 group-hover:text-black/70'
          }`}>{feature.description}</p>
      </div>
    </motion.div>
  );
}

// ===========================================
// Technologies Section
// ===========================================

function TechnologiesSection({ technologies }: { technologies: string[] }) {
  const { ref, opacity, y, prefersReducedMotion } = useScrollAnimation();

  return (
    <Section background="default" spacing="md">
      <motion.div
        ref={ref}
        style={prefersReducedMotion ? {} : { opacity, y }}
        className="text-center"
      >
        <span className="text-gold text-sm font-medium tracking-wider uppercase mb-4 block">
          Technologies We Use
        </span>
        <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-10">
          Built With Modern <span className="text-gold">Tech Stack</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
          {technologies.map((tech, index) => (
            <motion.span
              key={tech}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
              className="px-5 py-2.5 bg-transparent border border-gold/30 rounded-full text-white font-medium hover:bg-gold hover:text-black hover:border-gold transition-all duration-300 cursor-default"
            >
              {tech}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}

// ===========================================
// Process Section
// ===========================================

function ProcessSection({ process }: { process: ProcessStep[] }) {
  const { ref, opacity, y, prefersReducedMotion } = useScrollAnimation();

  return (
    <Section id="process" background="secondary" spacing="lg">
      <motion.div
        ref={ref}
        style={prefersReducedMotion ? {} : { opacity, y }}
        className="text-center mb-12 lg:mb-16"
      >
        <span className="text-gold text-sm font-medium tracking-wider uppercase mb-4 block">
          How We Work
        </span>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground">
          Our <span className="text-gold">Process</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {process.map((step, index) => (
          <ProcessCard key={step.step} step={step} index={index} />
        ))}
      </div>
    </Section>
  );
}

function ProcessCard({ step, index }: { step: ProcessStep; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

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
      className="group relative bg-transparent rounded-2xl p-8 overflow-hidden transition-all duration-300 hover:scale-[1.02]"
    >
      {/* Gold background sweep on hover */}
      <span className="absolute inset-0 bg-gold scale-y-0 group-hover:scale-y-100 transition-transform duration-500 ease-out origin-top rounded-2xl" />

      <div className="relative z-10">
        <span className="absolute top-0 right-0 text-5xl font-bold text-white/5 group-hover:text-black/10 transition-colors duration-300">
          {step.step}
        </span>
        <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center text-black font-bold text-sm mb-5 group-hover:bg-black group-hover:text-white transition-all duration-300">
          {step.step}
        </div>
        <h3 className="text-xl font-heading font-semibold text-white mb-3 group-hover:text-black transition-colors duration-300">
          {step.title}
        </h3>
        <p className="text-white/70 leading-relaxed group-hover:text-black/70 transition-colors duration-300">{step.description}</p>
      </div>
    </motion.div>
  );
}

// ===========================================
// FAQ Section
// ===========================================

function FAQSection({ faqs }: { faqs: FAQ[] }) {
  const { ref, opacity, y, prefersReducedMotion } = useScrollAnimation();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <Section background="default" spacing="lg">
      <motion.div
        ref={ref}
        style={prefersReducedMotion ? {} : { opacity, y }}
        className="max-w-6xl mx-auto"
      >
        <div className="text-center mb-12">
          <span className="text-gold text-sm font-medium tracking-wider uppercase mb-4 block">
            Common Questions
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground">
            Frequently Asked <span className="text-gold">Questions</span>
          </h2>
        </div>

        {/* FAQ Items Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-0 items-start">
          {/* Left Column */}
          <div className="space-y-2 md:space-y-3">
            {faqs.map((faq, index) => {
              if (index % 2 !== 0) return null;
              return (
                <FAQItem
                  key={index}
                  faq={faq}
                  isOpen={openIndex === index}
                  onToggle={() => handleToggle(index)}
                  prefersReducedMotion={prefersReducedMotion}
                />
              );
            })}
          </div>

          {/* Right Column */}
          <div className="space-y-2 md:space-y-3">
            {faqs.map((faq, index) => {
              if (index % 2 === 0) return null;
              return (
                <FAQItem
                  key={index}
                  faq={faq}
                  isOpen={openIndex === index}
                  onToggle={() => handleToggle(index)}
                  prefersReducedMotion={prefersReducedMotion}
                />
              );
            })}
          </div>
        </div>
      </motion.div>
    </Section>
  );
}

function FAQItem({
  faq,
  isOpen,
  onToggle,
  prefersReducedMotion
}: {
  faq: FAQ;
  isOpen: boolean;
  onToggle: () => void;
  prefersReducedMotion: boolean;
}) {
  const itemRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: itemRef,
    offset: ["start end", "start 0.7"],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [60, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);

  return (
    <motion.div
      ref={itemRef}
      style={prefersReducedMotion ? {} : { opacity, y, scale }}
      className="bg-transparent rounded-2xl py-3 px-4 transition-all duration-300"
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 text-left group"
        aria-expanded={isOpen}
      >
        <span className="text-base md:text-lg font-medium text-foreground group-hover:text-gold transition-colors duration-300">
          {faq.question}
        </span>
        <span
          className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-300 ${isOpen
            ? "bg-gold border-gold text-background"
            : "border-white/20 text-foreground group-hover:border-gold group-hover:text-gold"
            }`}
        >
          {isOpen ? (
            <Minus className="w-4 h-4" />
          ) : (
            <Plus className="w-4 h-4" />
          )}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              height: { duration: prefersReducedMotion ? 0.1 : 0.3, ease: [0.16, 1, 0.3, 1] },
              opacity: { duration: prefersReducedMotion ? 0.1 : 0.2 },
            }}
            className="overflow-hidden"
          >
            <p className="pt-4 text-muted-foreground text-sm md:text-base leading-relaxed">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ===========================================
// CTA Section
// ===========================================

function ServiceCTA({ title }: { title: string }) {
  const { ref, opacity, y, prefersReducedMotion } = useScrollAnimation();

  return (
    <Section background="secondary" spacing="lg">
      <motion.div
        ref={ref}
        style={prefersReducedMotion ? {} : { opacity, y }}
        className="relative bg-transparent text-center"
      >
        <div className="relative z-10">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            Ready to Get Started with <span className="text-gold">{title}</span>?
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto mb-10">
            Let&apos;s discuss how we can help transform your business with our expertise.
            Schedule a free consultation today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <AnimatedButton href="/contact" size="md">
              Start a Project
            </AnimatedButton>
            <AnimatedButton href="/projects" size="md" variant="outline">
              View Related Projects
            </AnimatedButton>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}

// ===========================================
// Main Component
// ===========================================

export default function ServiceDetailClient({ service }: ServiceDetailClientProps) {
  return (
    <main>
      <ServiceHero service={service} />
      <FeaturesSection features={service.features} />
      <TechnologiesSection technologies={service.technologies} />
      <ProcessSection process={service.process} />
      <FAQSection faqs={service.faqs} />
      <ServiceCTA title={service.title} />
    </main>
  );
}
