"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { Section, SectionHeader } from "@/components/layout/Section";
import { Card, CardImage } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FadeIn, SlideIn, StaggerContainer } from "@/components/animations";

// ===========================================
// Projects Section - Matching Tekmino Design
// ===========================================

export function ProjectsSection() {
  return (
    <Section id="projects" background="secondary" spacing="lg" withPattern>
      <FadeIn>
        <SectionHeader
          eyebrow="Our Work"
          title="Featured Projects"
          description="Explore our portfolio of successful projects that showcase our expertise in delivering exceptional digital solutions."
        />
      </FadeIn>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>

      {/* View All Link */}
      <FadeIn delay={0.6}>
        <div className="flex justify-center mt-12">
          <Button asChild variant="outline" size="lg">
            <Link href="/projects">
              View All Projects
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </FadeIn>
    </Section>
  );
}

// ===========================================
// Project Card Component
// ===========================================

interface ProjectCardProps {
  project: (typeof projects)[0];
  index: number;
}

function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <SlideIn direction="up" delay={index * 0.1}>
      <Link href={project.href} className="group block h-full">
        <Card variant="interactive" padding="none" className="overflow-hidden h-full flex flex-col">
          {/* Project Image */}
          <CardImage aspectRatio="video" className="relative">
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-background/60 to-transparent" />

            {/* Hover Overlay */}
            <motion.div
              className="absolute inset-0 bg-accent/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              initial={false}
            >
              <div className="w-14 h-14 rounded-full bg-background flex items-center justify-center">
                <ExternalLink className="w-6 h-6 text-accent" />
              </div>
            </motion.div>
          </CardImage>

          {/* Project Info */}
          <div className="p-6">
            {/* Category */}
            <span className="inline-block text-accent text-xs font-medium uppercase tracking-wider mb-2">
              {project.category}
            </span>

            {/* Title */}
            <h3 className="text-xl font-heading font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">
              {project.title}
            </h3>

            {/* Description */}
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              {project.description}
            </p>

            {/* Technologies */}
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-xs bg-white/5 border border-white/10 rounded-full text-muted-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </Card>
      </Link>
    </SlideIn>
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
