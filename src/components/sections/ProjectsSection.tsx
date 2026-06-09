"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useInView, useScroll, useTransform, type Variants } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ExternalLink } from "lucide-react";
import { Section, SectionHeader } from "@/components/layout/Section";
import { Card, CardImage } from "@/components/ui/card";
import { AnimatedButton } from "@/components/ui/animated-button";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// ===========================================
// Project type from API
// ===========================================

interface ProjectItem {
  _id: string;
  title: string;
  slug?: string;
  category?: string;
  shortDescription?: string;
  description?: string;
  technologies?: string[];
  image?: string;
  coverImage?: string;
  featured?: boolean;
  href?: string;
  isActive?: boolean;
}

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
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProjects() {
      try {
        const res = await fetch("/api/projects");
        if (!res.ok) throw new Error("Failed to fetch projects");
        const json = await res.json();
        setProjects(json.data?.items ?? []);
      } catch {
        setProjects([]);
      } finally {
        setLoading(false);
      }
    }
    fetchProjects();
  }, []);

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
        {loading ? (
          // Loading skeleton
          Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="bg-card-dark/40 rounded-2xl overflow-hidden animate-pulse"
            >
              <div className="aspect-video bg-white/5" />
              <div className="p-5 md:p-6">
                <div className="h-5 w-3/4 bg-white/10 rounded mb-3" />
                <div className="h-4 w-full bg-white/5 rounded mb-2" />
                <div className="h-4 w-2/3 bg-white/5 rounded mb-4" />
                <div className="flex gap-2">
                  <div className="h-6 w-16 bg-white/5 rounded-full" />
                  <div className="h-6 w-16 bg-white/5 rounded-full" />
                </div>
              </div>
            </div>
          ))
        ) : (
          projects.map((project, index) => (
            <ProjectCard
              key={project._id || project.title}
              project={project}
              index={index}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))
        )}
      </div>
    </Section>
  );
}

// ===========================================
// Project Card Component
// ===========================================

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  prefersReducedMotion: boolean;
}

function ProjectCard({ project, index, prefersReducedMotion }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const projectHref = project.href || (project.slug ? `/projects/${project.slug}` : "/projects");
  const projectImage = project.coverImage || project.image || "/images/projects/project-1.webp";
  const projectDescription = project.shortDescription || project.description || "";
  const projectTechnologies = project.technologies || [];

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
      <Link href={projectHref} className="block h-full">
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
                  src={projectImage}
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
                  {project.category || "Project"}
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
                {projectDescription}
              </p>

              {/* Technologies with slide-up animation */}
              <motion.div
                className="flex flex-wrap gap-2"
                variants={prefersReducedMotion ? {} : tagContainerVariants}
              >
                {projectTechnologies.map((tech) => (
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

export default ProjectsSection;
