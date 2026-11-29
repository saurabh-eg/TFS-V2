"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, Quote, ExternalLink, Calendar, Clock, Building2 } from "@/components/icons";
import { Section } from "@/components/layout/Section";
import { AnimatedButton } from "@/components/ui/animated-button";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { Project, ProjectResult, ProjectTestimonial } from "@/lib/content/projects";
import { categoryLabelByValue } from "../project-items";

// ===========================================
// Types
// ===========================================

// The project as read from content/projects/<slug>.md (type-only import; no fs in the browser).
type ProjectData = Project;
type Result = ProjectResult;
type Testimonial = ProjectTestimonial;

/** Renders text with blank-line-separated paragraphs. */
function Paragraphs({ text, className }: { text: string; className?: string }) {
  return (
    <>
      {text.split(/\n\s*\n/).map((para, i) => (
        <p key={i} className={className}>
          {para.trim()}
        </p>
      ))}
    </>
  );
}

interface ProjectDetailClientProps {
  project: ProjectData;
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
// Hero Section
// ===========================================

function ProjectHero({ project }: { project: ProjectData }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section background="default" spacing="lg" className="pt-32 md:pt-40">
      {/* Back Link */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReducedMotion ? 0.1 : 0.5 }}
        className="mb-8"
      >
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Projects
        </Link>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.1 : 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="inline-block text-gold text-sm font-medium tracking-wider uppercase mb-4">
            {[project.industry, categoryLabelByValue[project.category] || project.category]
              .filter(Boolean)
              .join(" · ")}
          </span>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-tight mb-6">
            {project.title.split(" ").slice(0, -1).join(" ")}{" "}
            <span className="text-gold">
              {project.title.split(" ").slice(-1)}
            </span>
          </h1>

          <p className="text-muted-foreground text-lg md:text-xl leading-relaxed mb-8">
            {project.overview || project.shortDescription}
          </p>

          {/* Project Meta */}
          <div className="flex flex-wrap gap-6 mb-8">
            {project.client && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Building2 className="w-4 h-4 text-accent" />
                <span>{project.client}</span>
              </div>
            )}
            {project.year && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="w-4 h-4 text-accent" />
                <span>{project.year}</span>
              </div>
            )}
            {project.duration && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="w-4 h-4 text-accent" />
                <span>{project.duration}</span>
              </div>
            )}
          </div>

          <AnimatedButton href="/contact" size="md">
            Start Similar Project
          </AnimatedButton>

          {project.liveUrl && (
            <AnimatedButton
              href={project.liveUrl}
              size="md"
              variant="outline"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-4"
              icon={<ExternalLink className="w-5 h-5" />}
            >
              {project.liveUrl.includes("play.google.com") ? "View on Google Play" : "Live Preview"}
            </AnimatedButton>
          )}
        </motion.div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.1 : 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
            <Image
              src={project.coverImage}
              alt={project.title}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>
        </motion.div>
      </div>
    </Section >
  );
}

// ===========================================
// Challenge & Solution Section
// ===========================================

function ChallengeSection({ project }: { project: ProjectData }) {
  const { ref, opacity, y, prefersReducedMotion } = useScrollAnimation();

  return (
    <Section background="secondary" spacing="md">
      <motion.div
        ref={ref}
        style={prefersReducedMotion ? {} : { opacity, y }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16"
      >
        {/* Challenge */}
        <div className="bg-card-dark border border-white/5 rounded-2xl p-8 lg:p-10">
          <h2 className="text-2xl font-heading font-bold text-foreground mb-4">
            The <span className="text-gold">Challenge</span>
          </h2>
          <div className="space-y-4">
            <Paragraphs text={project.challenge} className="text-muted-foreground leading-relaxed" />
          </div>
        </div>

        {/* Solution */}
        <div className="bg-card-dark border border-white/5 rounded-2xl p-8 lg:p-10">
          <h2 className="text-2xl font-heading font-bold text-foreground mb-4">
            Our <span className="text-accent">Solution</span>
          </h2>
          <div className="space-y-4">
            <Paragraphs text={project.solution} className="text-muted-foreground leading-relaxed" />
          </div>
        </div>
      </motion.div>
    </Section>
  );
}

// ===========================================
// Results Section
// ===========================================

function ResultsSection({ results, outcome }: { results: Result[]; outcome: string }) {
  const { ref, opacity, y, prefersReducedMotion } = useScrollAnimation();

  return (
    <Section background="default" spacing="md">
      <motion.div
        ref={ref}
        style={prefersReducedMotion ? {} : { opacity, y }}
      >
        <div className="text-center mb-12">
          <span className="text-gold text-sm font-medium tracking-wider uppercase mb-4 block">
            {"// Results"}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground">
            Impact & <span className="text-accent">Outcomes</span>
          </h2>
          {outcome && (
            <div className="max-w-3xl mx-auto mt-6 space-y-4">
              <Paragraphs text={outcome} className="text-muted-foreground text-lg leading-relaxed" />
            </div>
          )}
        </div>

        {results.length > 0 && <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {results.map((result, index) => (
            <motion.div
              key={result.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="text-center p-6 lg:p-8 bg-card-dark/50 rounded-2xl border border-white/5"
            >
              <div className="text-3xl lg:text-4xl font-bold text-accent mb-2">{result.metric}</div>
              <div className="text-sm text-muted-foreground">{result.label}</div>
            </motion.div>
          ))}
        </div>}
      </motion.div>
    </Section>
  );
}

// ===========================================
// Technologies & Features Section
// ===========================================

function TechFeaturesSection({ project }: { project: ProjectData }) {
  const { ref, opacity, y, prefersReducedMotion } = useScrollAnimation();

  return (
    <Section background="secondary" spacing="md">
      <motion.div
        ref={ref}
        style={prefersReducedMotion ? {} : { opacity, y }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16"
      >
        {/* Technologies */}
        <div>
          <h3 className="text-2xl font-heading font-bold text-foreground mb-6">
            Technologies <span className="text-accent">Used</span>
          </h3>
          <div className="flex flex-wrap gap-3">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-card-dark border border-white/10 rounded-full text-foreground font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Features */}
        <div>
          <h3 className="text-2xl font-heading font-bold text-foreground mb-6">
            Key <span className="text-gold">Features</span>
          </h3>
          <ul className="space-y-3">
            {project.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2.5 shrink-0" />
                <span className="text-muted-foreground">{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </Section>
  );
}

// ===========================================
// Gallery Section
// ===========================================

function GallerySection({ gallery, title }: { gallery: string[]; title: string }) {
  const { ref, opacity, y, prefersReducedMotion } = useScrollAnimation();

  return (
    <Section background="default" spacing="lg">
      <motion.div
        ref={ref}
        style={prefersReducedMotion ? {} : { opacity, y }}
      >
        <h3 className="text-2xl font-heading font-bold text-foreground mb-8 text-center">
          Project <span className="text-accent">Gallery</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {gallery.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="relative aspect-4/3 rounded-xl overflow-hidden"
            >
              <Image
                src={image}
                alt={`${title} screenshot ${index + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}

// ===========================================
// Testimonial Section
// ===========================================

function TestimonialSection({ testimonial }: { testimonial: Testimonial }) {
  const { ref, opacity, y, prefersReducedMotion } = useScrollAnimation();

  return (
    <Section background="secondary" spacing="sm">
      <motion.div
        ref={ref}
        style={prefersReducedMotion ? {} : { opacity, y }}
        className="max-w-3xl mx-auto text-center"
      >
        <Quote className="w-12 h-12 text-gold mx-auto mb-6" />
        <blockquote className="text-xl md:text-2xl font-heading text-foreground leading-relaxed mb-8">
          &ldquo;{testimonial.quote}&rdquo;
        </blockquote>
        <div>
          <div className="font-semibold text-foreground">{testimonial.author}</div>
          <div className="text-muted-foreground text-sm">{testimonial.role}</div>
        </div>
      </motion.div>
    </Section>
  );
}

// ===========================================
// CTA Section
// ===========================================

function ProjectCTA() {
  const { ref, opacity, y, prefersReducedMotion } = useScrollAnimation();

  return (
    <Section background="default" spacing="lg">
      <motion.div
        ref={ref}
        style={prefersReducedMotion ? {} : { opacity, y }}
        className="relative p-10 md:p-16 text-center overflow-hidden"
      >
        <div className="absolute inset-0 opacity-0">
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
            Ready to Start Your <span className="text-accent">Project</span>?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-10">
            Let&apos;s discuss how we can create something amazing for your business.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <AnimatedButton href="/contact" size="md">
              Get in Touch
            </AnimatedButton>
            <AnimatedButton href="/projects" size="md" variant="outline">
              View More Projects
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

export default function ProjectDetailClient({ project }: ProjectDetailClientProps) {
  return (
    <main>
      <ProjectHero project={project} />
      <ChallengeSection project={project} />
      {(project.results.length > 0 || project.outcome) && (
        <ResultsSection results={project.results} outcome={project.outcome} />
      )}
      <TechFeaturesSection project={project} />
      {project.gallery.length > 0 && <GallerySection gallery={project.gallery} title={project.title} />}
      {project.testimonial && <TestimonialSection testimonial={project.testimonial} />}
      <ProjectCTA />
    </main>
  );
}
