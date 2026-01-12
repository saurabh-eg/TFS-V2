"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useInView, useScroll, useTransform, type Variants } from "framer-motion";
import { useRef } from "react";
import { ExternalLink } from "lucide-react";
import { Section, SectionHeader } from "@/components/layout/Section";
import { Card, CardImage } from "@/components/ui/card";
import { AnimatedButton } from "@/components/ui/animated-button";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// ===========================================
// Hover Animation Variants
// ===========================================
const overlayVariants = {
  rest: { opacity: 0 },
  hover: {
    opacity: 1,
    transition: { duration: 0.3, ease: "easeOut" as const },
  },
} satisfies Variants;

const iconButtonVariants = {
  rest: { scale: 0.8, opacity: 0 },
  hover: {
    scale: 1,
    opacity: 1,
    transition: { duration: 0.25, ease: "backOut" as const },
  },
} satisfies Variants;

const imageVariants = {
  rest: { scale: 1, transition: { duration: 0.5, ease: "easeInOut" as const } },
  hover: {
    scale: 1.1,
    transition: { duration: 0.8, ease: "easeOut" as const },
  },
} satisfies Variants;

const tagContainerVariants = {
  rest: { y: 10, opacity: 0.8 },
  hover: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.3,
      ease: "easeOut" as const,
      staggerChildren: 0.05,
    },
  },
} satisfies Variants;

const tagVariants = {
  rest: { y: 5, opacity: 0.7 },
  hover: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.2 },
  },
} satisfies Variants;

// ===========================================
// Projects Section Component
// ===========================================

export function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section id="projects" background="secondary" spacing="sm" withPattern>
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12 lg:mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: prefersReducedMotion ? 0.1 : 0.6 }}
        >
          <span className="text-gold text-sm font-medium tracking-wider uppercase mb-4 block">
            Our Work
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground leading-tight">
            Featured{" "}
            <span className="text-gold">Projects</span>.
          </h2>
          <p className="text-muted-foreground text-base md:text-lg mt-4 max-w-2xl">
            Explore our portfolio of successful projects that showcase our expertise in delivering exceptional digital solutions.
          </p>
        </motion.div>

        {/* View All Projects Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mt-6 lg:mt-0"
        >
          <AnimatedButton href="/projects" size="md">
            View All Projects
          </AnimatedButton>
        </motion.div>
      </div>

      {/* Projects Grid */}
      <div
        ref={containerRef}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
      >
        {projects.map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            index={index}
            prefersReducedMotion={prefersReducedMotion}
          />
        ))}
      </div>
    </Section>
  );
}

// ===========================================
// Project Card Component
// ===========================================

interface ProjectCardProps {
  project: (typeof projects)[0];
  index: number;
  prefersReducedMotion: boolean;
}

function ProjectCard({ project, index, prefersReducedMotion }: ProjectCardProps) {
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
      <Link href={project.href} className="block h-full">
        <motion.div
          initial="rest"
          whileHover="hover"
          animate="rest"
          className="h-full"
        >
          <Card
            variant="interactive"
            padding="none"
            className="overflow-hidden h-full flex flex-col group shadow-lg hover:shadow-2xl transition-all duration-500 bg-card-dark/40"
          >
            {/* Project Image */}
            <CardImage aspectRatio="video" className="relative overflow-hidden">
              {/* Image with zoom effect */}
              <motion.div
                className="absolute inset-0"
                variants={prefersReducedMotion ? {} : imageVariants}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                  className="object-cover"
                />
              </motion.div>

              {/* Gradient Overlay (always visible) */}
              <div className="absolute inset-0 bg-linear-to-t from-background/70 via-background/20 to-transparent" />

              {/* Hover Overlay - Gold tint */}
              <motion.div
                className="absolute inset-0 bg-gold/20"
                variants={prefersReducedMotion ? {} : overlayVariants}
              />

              {/* Hover Button - Centered, no border */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                variants={prefersReducedMotion ? {} : overlayVariants}
              >
                <motion.div
                  className="w-14 h-14 rounded-full bg-gold flex items-center justify-center shadow-xl"
                  variants={prefersReducedMotion ? {} : iconButtonVariants}
                >
                  <ExternalLink className="w-5 h-5 text-black" />
                </motion.div>
              </motion.div>

              {/* Category Badge */}
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1.5 bg-background/80 backdrop-blur-sm rounded-full text-xs font-medium text-accent uppercase tracking-wider">
                  {project.category}
                </span>
              </div>
            </CardImage>

            {/* Project Info */}
            <div className="p-5 md:p-6 flex flex-col flex-1">
              {/* Title */}
              <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground mb-2 group-hover:text-gold transition-colors duration-300">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">
                {project.description}
              </p>

              {/* Technologies with slide-up animation */}
              <motion.div
                className="flex flex-wrap gap-2"
                variants={prefersReducedMotion ? {} : tagContainerVariants}
              >
                {project.technologies.map((tech) => (
                  <motion.span
                    key={tech}
                    variants={prefersReducedMotion ? {} : tagVariants}
                    className="px-3 py-1 text-xs bg-white/5 rounded-full text-muted-foreground hover:bg-gold/20 hover:text-white transition-colors duration-200"
                  >
                    {tech}
                  </motion.span>
                ))}
              </motion.div>
            </div>
          </Card>
        </motion.div>
      </Link>
    </motion.div>
  );
}

// ===========================================
// Projects Data
// ===========================================

const projects = [
  {
    title: "E-Commerce Platform",
    category: "Web Development",
    description:
      "A full-featured e-commerce platform with real-time inventory management and secure payment processing.",
    technologies: ["Next.js", "Node.js", "MongoDB", "Stripe"],
    href: "/projects/ecommerce-platform",
    image: "/images/projects/project-1.webp",
  },
  {
    title: "Healthcare Mobile App",
    category: "Mobile Development",
    description:
      "Patient-centric healthcare app enabling appointment booking, telemedicine, and health tracking.",
    technologies: ["React Native", "Firebase", "HealthKit"],
    href: "/projects/healthcare-app",
    image: "/images/projects/project-2.webp",
  },
  {
    title: "AI Analytics Dashboard",
    category: "AI & Machine Learning",
    description:
      "Intelligent analytics platform with predictive insights and automated reporting capabilities.",
    technologies: ["Python", "TensorFlow", "React", "D3.js"],
    href: "/projects/ai-analytics",
    image: "/images/projects/project-3.webp",
  },
  {
    title: "FinTech Solution",
    category: "Cloud Solutions",
    description:
      "Secure financial technology platform with real-time transaction processing and fraud detection.",
    technologies: ["AWS", "Kubernetes", "Node.js", "PostgreSQL"],
    href: "/projects/fintech-solution",
    image: "/images/projects/project-4.webp",
  },
];

export default ProjectsSection;
