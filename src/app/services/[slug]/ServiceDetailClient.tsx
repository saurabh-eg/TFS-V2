"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { SealCheck, ArrowRight, ArrowLeft, Plus, Minus, MapPin, Phone, Mail } from "@/components/icons";
import { Section } from "@/components/layout/Section";
import { AnimatedButton } from "@/components/ui/animated-button";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { Service } from "@/content/services";

// ===========================================
// Types
// ===========================================

/**
 * The content this layout renders. Service pages pass a Service; the hire
 * pages and the Kolkata page pass the same fields with their own text.
 */
export type DetailContent = Pick<
  Service,
  | "title"
  | "subtitle"
  | "description"
  | "whoFor"
  | "featuresHeading"
  | "features"
  | "techHeading"
  | "technologies"
  | "process"
  | "engagement"
  | "faqs"
> & {
  /** Small label above the H1 (defaults to the title) */
  label?: string;
  /** H2 of the "who it is for" block (defaults to "Who our <title> service is for") */
  whoForHeading?: string;
  /** Closing call to action: "<lead> <highlight>?" */
  cta?: { lead: string; highlight: string };
};

type ServiceData = DetailContent;
type ServiceFeature = Service["features"][number];
type ProcessStep = Service["process"][number];
type FAQ = Service["faqs"][number];

/** A case study card for this service (built on the server from content/projects). */
export interface ServiceCaseStudy {
  slug: string;
  title: string;
  shortDescription: string;
  coverImage: string;
}

/** A related page link (built on the server). */
export interface RelatedService {
  href: string;
  title: string;
  shortDescription: string;
}

/** Office details, shown on location pages. */
export interface LocationInfo {
  heading: string;
  address: string;
  phone: string;
  email: string;
  mapUrl: string;
}

interface ServiceDetailClientProps {
  service: ServiceData;
  caseStudies: ServiceCaseStudy[];
  related: RelatedService[];
  /** Back link above the label (defaults to All Services) */
  back?: { href: string; label: string };
  relatedHeading?: string;
  location?: LocationInfo;
}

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

function ServiceHero({ service, back }: { service: ServiceData; back: { href: string; label: string } }) {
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
            href={back.href}
            className="inline-flex items-center gap-2 text-white/50 hover:text-gold transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">{back.label}</span>
          </Link>
        </motion.div>

        {/* Service Label */}
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-block text-gold text-sm font-medium tracking-wider uppercase mb-6"
        >
          {service.label ?? service.title}
        </motion.span>

        {/* Title: plain text, visible at first paint (it is the page's LCP element) */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-heading font-bold leading-[1.1] mb-8 text-white">
          {service.subtitle}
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
            Get a Fixed Quote
          </AnimatedButton>
          <AnimatedButton href="#process" size="md" variant="outline">
            How We Work
          </AnimatedButton>
        </motion.div>
      </div>
    </Section>
  );
}

// ===========================================
// Features Section
// ===========================================

function FeaturesSection({ features, heading }: { features: ServiceFeature[]; heading: string }) {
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
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground max-w-4xl mx-auto">
          {heading}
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
        <SealCheck className={`w-9 h-9 mb-5 transition-colors duration-300 ${index === 0 ? 'text-black [--tick-color:#e5b941]' : 'text-gold group-hover:text-black group-hover:[--tick-color:#e5b941]'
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

function TechnologiesSection({ technologies, heading }: { technologies: string[]; heading: string }) {
  const { ref, opacity, y, prefersReducedMotion } = useScrollAnimation();

  return (
    <Section background="default" spacing="md">
      <motion.div
        ref={ref}
        style={prefersReducedMotion ? {} : { opacity, y }}
        className="text-center"
      >
        <span className="text-gold text-sm font-medium tracking-wider uppercase mb-4 block">
          Tools and Technology
        </span>
        <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-10">
          {heading}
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

function FAQSection({ faqs, title }: { faqs: FAQ[]; title: string }) {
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
            {title} <span className="text-gold">FAQs</span>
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

      {/* Always in the HTML (collapsed when closed): the answers are also in FAQ structured data */}
      <motion.div
        initial={false}
        animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{
          height: { duration: prefersReducedMotion ? 0.1 : 0.3, ease: [0.16, 1, 0.3, 1] },
          opacity: { duration: prefersReducedMotion ? 0.1 : 0.2 },
        }}
        className="overflow-hidden"
        aria-hidden={!isOpen}
      >
        <p className="text-read pt-4 text-muted-foreground text-sm md:text-base leading-relaxed">
          {faq.answer}
        </p>
      </motion.div>
    </motion.div>
  );
}

// ===========================================
// CTA Section
// ===========================================

function ServiceCTA({ title, cta }: { title: string; cta?: { lead: string; highlight: string } }) {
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
            {cta ? cta.lead : "Ready to Get Started with"}{" "}
            <span className="text-gold">{cta ? cta.highlight : title}</span>?
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto mb-10">
            Tell us what you need. After a free call we send a fixed quote, so you know the
            scope, timeline and price before any work starts.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <AnimatedButton href="/contact" size="md">
              Get a Fixed Quote
            </AnimatedButton>
            <AnimatedButton href="/projects" size="md" variant="outline">
              See Our Work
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

export default function ServiceDetailClient({
  service,
  caseStudies,
  related,
  back = { href: "/services", label: "All Services" },
  relatedHeading = "Related services",
  location,
}: ServiceDetailClientProps) {
  return (
    <main>
      <ServiceHero service={service} back={back} />
      <WhoForSection
        text={service.whoFor}
        heading={service.whoForHeading ?? `Who our ${service.title} service is for`}
      />
      <FeaturesSection features={service.features} heading={service.featuresHeading} />
      <TechnologiesSection technologies={service.technologies} heading={service.techHeading} />
      <ProcessSection process={service.process} />
      <EngagementSection models={service.engagement} />
      <CaseStudiesSection items={caseStudies} />
      <FAQSection faqs={service.faqs} title={service.title} />
      <RelatedServicesSection items={related} heading={relatedHeading} />
      {location && <LocationSection info={location} />}
      <ServiceCTA title={service.title} cta={service.cta} />
    </main>
  );
}

// ===========================================
// Who It Is For
// ===========================================

function WhoForSection({ text, heading }: { text: string; heading: string }) {
  return (
    <Section background="secondary" spacing="md">
      <div className="max-w-4xl mx-auto text-center">
        <span className="text-gold text-sm font-medium tracking-wider uppercase mb-4 block">
          Who It Is For
        </span>
        <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-6">
          {heading}
        </h2>
        <p className="text-white/70 text-lg leading-relaxed">{text}</p>
      </div>
    </Section>
  );
}

// ===========================================
// Engagement Models (no prices by design: every project gets a fixed quote)
// ===========================================

function EngagementSection({ models }: { models: ServiceData["engagement"] }) {
  if (models.length === 0) return null;
  const cols = models.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2";
  return (
    <Section background="default" spacing="md">
      <div className="text-center mb-10">
        <span className="text-gold text-sm font-medium tracking-wider uppercase mb-4 block">
          Ways to Work With Us
        </span>
        <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground">
          Engagement models
        </h2>
      </div>
      <div className={`grid grid-cols-1 gap-6 ${cols} max-w-5xl mx-auto`}>
        {models.map((m) => (
          <div key={m.name} className="rounded-2xl border border-white/10 bg-card-dark/40 p-6">
            <h3 className="text-lg font-heading font-semibold text-white mb-2">{m.name}</h3>
            <p className="text-white/60 leading-relaxed">{m.description}</p>
          </div>
        ))}
      </div>
      <p className="text-center text-white/50 text-sm mt-8">
        Every project starts with a free call and a fixed quote.
      </p>
    </Section>
  );
}

// ===========================================
// Case Studies
// ===========================================

function CaseStudiesSection({ items }: { items: ServiceCaseStudy[] }) {
  if (items.length === 0) return null;
  return (
    <Section background="secondary" spacing="lg">
      <div className="text-center mb-10">
        <span className="text-gold text-sm font-medium tracking-wider uppercase mb-4 block">
          Our Work
        </span>
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
          Related case studies
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((p) => (
          <Link
            key={p.slug}
            href={`/projects/${p.slug}`}
            className="group rounded-2xl overflow-hidden border border-white/10 bg-card-dark/40 hover:border-gold/40 transition-colors"
          >
            <div className="relative aspect-video overflow-hidden">
              <Image
                src={p.coverImage}
                alt={p.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6">
              <h3 className="text-lg font-heading font-semibold text-white group-hover:text-gold transition-colors mb-2">
                {p.title}
              </h3>
              <p className="text-white/60 text-sm leading-relaxed line-clamp-3">{p.shortDescription}</p>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  );
}

// ===========================================
// Related Services
// ===========================================

function RelatedServicesSection({ items, heading }: { items: RelatedService[]; heading: string }) {
  if (items.length === 0) return null;
  return (
    <Section background="default" spacing="md">
      <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground text-center mb-8">
        {heading}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {items.map((r) => (
          <Link
            key={r.href}
            href={r.href}
            className="group rounded-2xl border border-white/10 p-6 hover:border-gold/40 transition-colors"
          >
            <h3 className="text-lg font-heading font-semibold text-white group-hover:text-gold transition-colors mb-2 flex items-center gap-2">
              {r.title} <ArrowRight className="w-4 h-4" />
            </h3>
            <p className="text-white/60 text-sm leading-relaxed">{r.shortDescription}</p>
          </Link>
        ))}
      </div>
    </Section>
  );
}

// ===========================================
// Location (office address, phone, map)
// ===========================================

function LocationSection({ info }: { info: LocationInfo }) {
  return (
    <Section background="secondary" spacing="md">
      <div className="max-w-4xl mx-auto rounded-2xl border border-white/10 bg-card-dark/40 p-8 md:p-10">
        <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-6">{info.heading}</h2>
        <ul className="space-y-4 text-white/70">
          <li className="flex items-start gap-3">
            <MapPin className="w-5 h-5 mt-0.5 shrink-0 text-gold" />
            <a href={info.mapUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">
              {info.address}
            </a>
          </li>
          <li className="flex items-start gap-3">
            <Phone className="w-5 h-5 mt-0.5 shrink-0 text-gold" />
            <a href={`tel:${info.phone.replace(/\s+/g, "")}`} className="hover:text-gold transition-colors">
              {info.phone}
            </a>
          </li>
          <li className="flex items-start gap-3">
            <Mail className="w-5 h-5 mt-0.5 shrink-0 text-gold" />
            <a href={`mailto:${info.email}`} className="hover:text-gold transition-colors">
              {info.email}
            </a>
          </li>
        </ul>
      </div>
    </Section>
  );
}
