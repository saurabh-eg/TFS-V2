"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Code2,
  Smartphone,
  Brain,
  Cloud,
  Palette,
  Shield,
  ArrowRight,
  CheckCircle2
} from "lucide-react";
import { Section } from "@/components/layout/Section";
import { AnimatedButton } from "@/components/ui/animated-button";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// ===========================================
// Services Data
// ===========================================

const services = [
  {
    slug: "web-development",
    icon: Code2,
    title: "Web Development",
    shortDesc: "Custom web applications built with modern technologies for optimal performance.",
    description: "We build fast, secure, and scalable web applications using cutting-edge technologies like Next.js, React, and Node.js. From simple landing pages to complex enterprise solutions, we deliver exceptional digital experiences.",
    features: [
      "Custom Web Applications",
      "E-commerce Solutions",
      "Progressive Web Apps (PWA)",
      "API Development & Integration",
      "Content Management Systems",
      "Performance Optimization",
    ],
    color: "accent",
  },
  {
    slug: "mobile-apps",
    icon: Smartphone,
    title: "Mobile App Development",
    shortDesc: "Native and cross-platform mobile apps that users love.",
    description: "Create powerful mobile experiences with our expert development team. We build iOS and Android applications using React Native and native technologies that engage users and drive business growth.",
    features: [
      "iOS & Android Development",
      "Cross-Platform Solutions",
      "React Native Applications",
      "App Store Optimization",
      "Push Notifications",
      "Offline Functionality",
    ],
    color: "gold",
  },
  {
    slug: "ai-solutions",
    icon: Brain,
    title: "AI & Machine Learning",
    shortDesc: "Intelligent solutions that transform data into actionable insights.",
    description: "Harness the power of artificial intelligence and machine learning to automate processes, gain insights, and create competitive advantages. From predictive analytics to natural language processing.",
    features: [
      "Machine Learning Models",
      "Natural Language Processing",
      "Computer Vision",
      "Predictive Analytics",
      "AI Chatbots & Assistants",
      "Data Analysis & Visualization",
    ],
    color: "accent",
  },
  {
    slug: "cloud-services",
    icon: Cloud,
    title: "Cloud Solutions",
    shortDesc: "Scalable cloud infrastructure and DevOps practices.",
    description: "Modernize your infrastructure with our cloud expertise. We design, implement, and manage cloud solutions on AWS, Azure, and Google Cloud that scale with your business needs.",
    features: [
      "Cloud Architecture Design",
      "Migration Services",
      "DevOps & CI/CD",
      "Kubernetes & Containerization",
      "Serverless Architecture",
      "Cloud Security & Compliance",
    ],
    color: "gold",
  },
  {
    slug: "ui-ux-design",
    icon: Palette,
    title: "UI/UX Design",
    shortDesc: "Beautiful, intuitive designs that delight users.",
    description: "Create exceptional user experiences with our design team. We craft intuitive interfaces that not only look stunning but also drive conversions and user engagement.",
    features: [
      "User Research & Analysis",
      "Wireframing & Prototyping",
      "Visual Design",
      "Design Systems",
      "Usability Testing",
      "Responsive Design",
    ],
    color: "accent",
  },
  {
    slug: "cybersecurity",
    icon: Shield,
    title: "Cybersecurity",
    shortDesc: "Protect your digital assets with enterprise-grade security.",
    description: "Safeguard your business with comprehensive security solutions. From vulnerability assessments to incident response, we protect your digital assets against evolving threats.",
    features: [
      "Security Audits",
      "Penetration Testing",
      "Compliance & Governance",
      "Incident Response",
      "Security Training",
      "24/7 Monitoring",
    ],
    color: "gold",
  },
];

// ===========================================
// Hero Section
// ===========================================

function ServicesHero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section background="default" spacing="lg" className="pt-32 md:pt-40">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReducedMotion ? 0.1 : 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="text-center max-w-3xl mx-auto"
      >
        <span className="text-gold text-sm font-medium tracking-wider uppercase mb-4 block">
          // What We Do
        </span>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-tight mb-6">
          Services That Drive{" "}
          <span className="text-accent">Results</span>
        </h1>
        <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
          From strategy to execution, we provide comprehensive digital solutions
          that help businesses innovate, grow, and succeed in the digital age.
        </p>
      </motion.div>
    </Section>
  );
}

// ===========================================
// Service Card Component
// ===========================================

interface ServiceCardProps {
  service: typeof services[0];
  index: number;
}

function ServiceCard({ service, index }: ServiceCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "start 0.7"],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [60, 0]);

  const cardIndex = String(index + 1).padStart(2, "0");

  return (
    <motion.div
      ref={cardRef}
      style={prefersReducedMotion ? {} : { opacity, y }}
      className="h-full"
    >
      <Link href={`/services/${service.slug}`} className="block h-full">
        <div className="group relative overflow-hidden h-full min-h-[400px] bg-card-dark rounded-2xl border border-white/5 transition-all duration-300">
          {/* Animated Background Overlay (Center Sweep) */}
          <div className="absolute inset-0 bg-gold z-0 transform scale-0 group-hover:scale-100 transition-transform duration-500 ease-out origin-center rounded-2xl" />

          {/* Card Number - Dark Square Box */}
          <div className="absolute top-0 right-0 w-16 h-16 bg-card-dark flex items-center justify-center z-10">
            <span className="text-gold text-sm font-medium">
              {cardIndex}.
            </span>
          </div>

          {/* Main Content Area */}
          <div className="relative z-10 h-full p-8 flex flex-col">
            {/* Title */}
            <h3 className="text-xl lg:text-2xl font-heading font-semibold text-foreground mb-3 mt-6 transition-colors duration-300 group-hover:text-black pr-12">
              {service.title}
            </h3>

            {/* Description */}
            <p className="text-muted-foreground leading-relaxed mb-6 group-hover:text-black/80 transition-colors duration-300">
              {service.shortDesc}
            </p>

            {/* Features Preview */}
            <ul className="space-y-2 mb-6 flex-grow">
              {service.features.slice(0, 3).map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground group-hover:text-black/70 transition-colors duration-300">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0 group-hover:text-black transition-colors duration-300" />
                  {feature}
                </li>
              ))}
            </ul>

            {/* Learn More Link */}
            <div className="flex items-center gap-1 text-gold group-hover:text-black transition-colors duration-300 mt-auto">
              <span className="text-sm font-medium">Learn more</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

// ===========================================
// Services Grid Section
// ===========================================

function ServicesGrid() {
  return (
    <Section background="secondary" spacing="lg">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {services.map((service, index) => (
          <ServiceCard key={service.slug} service={service} index={index} />
        ))}
      </div>
    </Section>
  );
}

// ===========================================
// Why Choose Us Section
// ===========================================

const whyChooseUs = [
  {
    title: "Expert Team",
    description: "Our team of 50+ professionals brings decades of combined experience across all technology domains.",
  },
  {
    title: "Proven Track Record",
    description: "With 150+ successful projects and 98% client satisfaction, we deliver results that matter.",
  },
  {
    title: "Agile Methodology",
    description: "We use agile practices for faster delivery, flexibility, and transparent communication throughout.",
  },
  {
    title: "24/7 Support",
    description: "Our dedicated support team ensures your solutions run smoothly around the clock.",
  },
];

function WhyChooseUs() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "start 0.7"],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [60, 0]);

  return (
    <Section background="default" spacing="lg">
      <motion.div
        ref={containerRef}
        style={prefersReducedMotion ? {} : { opacity, y }}
      >
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <span className="text-gold text-sm font-medium tracking-wider uppercase mb-4 block">
            // Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground">
            Partner With the <span className="text-accent">Best</span>
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {whyChooseUs.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="flex gap-4 p-6 bg-card-dark/50 border border-white/5 rounded-xl"
            >
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}

// ===========================================
// CTA Section
// ===========================================

function ServicesCTA() {
  const { ref, opacity, y, prefersReducedMotion } = useScrollAnimation();

  return (
    <Section background="secondary" spacing="lg">
      <motion.div
        ref={ref}
        style={prefersReducedMotion ? {} : { opacity, y }}
        className="relative bg-card-dark border border-white/5 rounded-3xl p-10 md:p-16 text-center overflow-hidden"
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        <div className="relative z-10">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            Ready to Get <span className="text-accent">Started</span>?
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
// Main Services Page
// ===========================================

export default function ServicesPage() {
  return (
    <main>
      <ServicesHero />
      <ServicesGrid />
      <WhyChooseUs />
      <ServicesCTA />
    </main>
  );
}

// Export services data for use in other components
export { services };
