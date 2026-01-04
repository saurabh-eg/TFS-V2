"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Code, Smartphone, Palette, Cloud, Bot, Shield } from "lucide-react";
import { Section, SectionHeader } from "@/components/layout/Section";
import { Card, CardContent } from "@/components/ui/card";
import { FadeIn, SlideIn, StaggerContainer } from "@/components/animations";

// ===========================================
// Services Section - Matching Tekmino Design
// ===========================================

export function ServicesSection() {
  return (
    <Section
      id="services"
      background="secondary"
      spacing="lg"
      withPattern
    >
      <FadeIn>
        <SectionHeader
          eyebrow="What We Do"
          title="Services That Drive Results"
          description="We offer comprehensive digital solutions tailored to your business needs, from web development to AI integration."
        />
      </FadeIn>

      <StaggerContainer
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        staggerDelay={0.1}
      >
        {services.map((service, index) => (
          <ServiceCard key={service.title} service={service} index={index} />
        ))}
      </StaggerContainer>

      {/* View All Link */}
      <FadeIn delay={0.6}>
        <div className="flex justify-center mt-12">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-accent hover:text-accent/80 font-medium group"
          >
            View All Services
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>
      </FadeIn>
    </Section>
  );
}

// ===========================================
// Service Card Component
// ===========================================

interface ServiceCardProps {
  service: (typeof services)[0];
  index: number;
}

function ServiceCard({ service, index }: ServiceCardProps) {
  const Icon = service.icon;

  return (
    <SlideIn direction="up" delay={index * 0.1}>
      <Link href={service.href}>
        <Card
          variant="interactive"
          padding="lg"
          className="h-full min-h-70 flex flex-col"
        >
          <CardContent className="flex flex-col h-full">
            {/* Icon */}
            <motion.div
              className="w-14 h-14 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors"
              whileHover={{ scale: 1.05, rotate: 5 }}
            >
              <Icon className="w-6 h-6 text-accent" />
            </motion.div>

            {/* Title */}
            <h3 className="text-xl font-heading font-semibold text-foreground mb-3 group-hover:text-accent transition-colors">
              {service.title}
            </h3>

            {/* Description */}
            <p className="text-muted-foreground text-sm leading-relaxed grow">
              {service.description}
            </p>

            {/* Arrow Link */}
            <div className="flex items-center gap-2 mt-6 text-accent">
              <span className="text-sm font-medium">Learn More</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </div>
          </CardContent>
        </Card>
      </Link>
    </SlideIn>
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
      "Custom web applications built with modern technologies like Next.js, React, and Node.js for optimal performance.",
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
      "Intelligent solutions powered by AI and ML to automate processes and derive insights from data.",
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
