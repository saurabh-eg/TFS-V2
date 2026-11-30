"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote, ExternalLink, Calendar, Clock, Building2, SealCheck, Plus } from "@/components/icons";
import { Section } from "@/components/layout/Section";
import { AnimatedButton } from "@/components/ui/animated-button";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { Project, ProjectResult, ProjectTestimonial, ProjectFAQ } from "@/lib/content/projects";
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

/** Another case study, linked at the bottom of the page. */
export interface MoreProject {
  slug: string;
  title: string;
  industry: string;
  shortDescription: string;
  coverImage: string;
}

/** A blog post written about this project. */
export interface ProjectPost {
  slug: string;
  title: string;
}

interface ProjectDetailClientProps {
  project: ProjectData;
  more: MoreProject[];
  posts: ProjectPost[];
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
            {project.shortDescription || project.overview}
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

          {/* One row on wide screens; on phones the buttons wrap and stay left-aligned. */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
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
                icon={<ExternalLink className="w-5 h-5" />}
              >
                {project.liveUrl.includes("play.google.com") ? "View on Google Play" : "Live Preview"}
              </AnimatedButton>
            )}
          </div>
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
// Results strip (numbers first: buyers skim)
// ===========================================

function ResultsStrip({ results }: { results: Result[] }) {
  if (results.length === 0) return null;
  const cols = results.length >= 4 ? "lg:grid-cols-4" : results.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2";
  return (
    <Section background="secondary" spacing="sm">
      <div className={`grid grid-cols-2 ${cols} gap-4 lg:gap-6`}>
        {results.map((result) => (
          <div key={result.label} className="text-center p-5 lg:p-6 bg-card-dark/50 rounded-2xl border border-white/5">
            <div className="text-3xl lg:text-4xl font-bold text-accent mb-1">{result.metric}</div>
            <div className="text-sm text-muted-foreground">{result.label}</div>
          </div>
        ))}
      </div>
    </Section>
  );
}

// ===========================================
// Story (overview, challenge, solution, outcome) + facts sidebar
// ===========================================

function StorySection({ project, posts }: { project: ProjectData; posts: ProjectPost[] }) {
  const blocks = [
    { id: "overview", title: <>Project <span className="text-gold">Overview</span></>, text: project.overview },
    { id: "challenge", title: <>The <span className="text-gold">Challenge</span></>, text: project.challenge },
    { id: "solution", title: <>Our <span className="text-accent">Solution</span></>, text: project.solution },
    { id: "outcome", title: <>The <span className="text-accent">Outcome</span></>, text: project.outcome },
  ].filter((b) => b.text);

  const facts: Array<[string, string]> = (
    [
      ["Client", project.client],
      ["Industry", project.industry],
      ["Type", categoryLabelByValue[project.category] || project.category],
      ["Year", project.year],
      ["Timeline", project.duration],
    ] as Array<[string, string]>
  ).filter(([, value]) => Boolean(value));

  // Not wrapped in <Section>: its overflow-hidden would stop the sidebar from sticking.
  return (
    <div className="bg-background py-16 md:py-24 w-full max-w-[1320px] mx-auto px-6 md:px-12 xl:px-16">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16">
        <div className="lg:col-span-2 space-y-12">
          {blocks.map((block) => (
            <div key={block.id} id={block.id}>
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-4">{block.title}</h2>
              <div className="space-y-4 max-w-3xl">
                <Paragraphs text={block.text} className="text-read text-muted-foreground text-lg leading-relaxed" />
              </div>
            </div>
          ))}
        </div>

        <aside className="lg:sticky lg:top-28 self-start space-y-6">
          {facts.length > 0 && (
            <div className="rounded-2xl border border-white/10 bg-card-dark/50 p-6">
              <h3 className="text-lg font-heading font-semibold text-foreground mb-4">Project details</h3>
              <dl className="text-sm">
                {facts.map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4 py-3 border-b border-white/5 last:border-0">
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="text-foreground text-right">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {project.technologies.length > 0 && (
            <div className="rounded-2xl border border-white/10 bg-card-dark/50 p-6">
              <h3 className="text-lg font-heading font-semibold text-foreground mb-4">Technologies</h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 bg-background border border-white/10 rounded-full text-sm text-foreground/90"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {posts.length > 0 && (
            <div className="rounded-2xl border border-white/10 bg-card-dark/50 p-6">
              <h3 className="text-lg font-heading font-semibold text-foreground mb-4">From our blog</h3>
              <ul className="space-y-3">
                {posts.map((post) => (
                  <li key={post.slug}>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="group flex items-start gap-2 text-sm text-foreground/90 hover:text-gold transition-colors"
                    >
                      <span>{post.title}</span>
                      <ArrowRight className="w-4 h-4 mt-0.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="rounded-2xl border border-white/10 bg-card-dark/50 p-6">
            <h3 className="text-lg font-heading font-semibold text-foreground mb-2">Want something similar?</h3>
            <p className="text-sm text-muted-foreground mb-5">
              Tell us what you need. After a free call we send a fixed quote.
            </p>
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-black hover:bg-accent/90 transition-colors"
            >
              Get a Fixed Quote <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}

// ===========================================
// Features
// ===========================================

function FeaturesSection({ features }: { features: string[] }) {
  if (features.length === 0) return null;
  return (
    <Section background="secondary" spacing="md">
      <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-8">
        What we <span className="text-gold">built</span>
      </h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {features.map((feature) => (
          <li key={feature} className="flex items-center gap-3 rounded-xl border border-white/5 bg-card-dark/40 p-4">
            <SealCheck className="w-6 h-6 text-accent shrink-0" />
            <span className="text-foreground/90">{feature}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}

// ===========================================
// Gallery Section
// ===========================================

function GallerySection({ gallery, title }: { gallery: string[]; title: string }) {
  const cols = gallery.length === 1 ? "" : gallery.length === 2 || gallery.length === 4 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3";
  return (
    <Section background="default" spacing="md">
      <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-8">
        Project <span className="text-accent">Gallery</span>
      </h2>
      <div className={`grid grid-cols-1 ${cols} gap-6`}>
        {gallery.map((image, index) => (
          <div key={image} className="relative aspect-4/3 rounded-xl overflow-hidden border border-white/5">
            <Image
              src={image}
              alt={`${title} screenshot ${index + 1}`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </Section>
  );
}

// ===========================================
// FAQs (answers stay in the HTML, matching the FAQPage schema)
// ===========================================

function FAQSection({ faqs, title }: { faqs: ProjectFAQ[]; title: string }) {
  if (faqs.length === 0) return null;
  return (
    <Section background="default" spacing="md">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-8 text-center">
          {title} <span className="text-gold">FAQs</span>
        </h2>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <details
              key={faq.question}
              className="group rounded-xl border border-white/10 bg-card-dark/40 open:border-gold/30 transition-colors"
              open={i === 0}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-left font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                {faq.question}
                <Plus className="w-5 h-5 shrink-0 text-gold transition-transform duration-300 group-open:rotate-45" />
              </summary>
              <p className="text-read px-5 pb-5 text-muted-foreground leading-relaxed">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}

// ===========================================
// More case studies
// ===========================================

function MoreProjectsSection({ items }: { items: MoreProject[] }) {
  if (items.length === 0) return null;
  return (
    <Section background="secondary" spacing="md">
      <div className="flex items-end justify-between gap-4 mb-8">
        <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground">
          More case <span className="text-gold">studies</span>
        </h2>
        <Link href="/projects" className="text-sm text-accent hover:underline whitespace-nowrap">
          All projects
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-5">
              {p.industry && (
                <p className="text-xs font-semibold uppercase tracking-wider text-gold/80 mb-2">{p.industry}</p>
              )}
              <h3 className="text-lg font-heading font-semibold text-white group-hover:text-gold transition-colors mb-2">
                {p.title}
              </h3>
              <p className="text-white/60 text-sm leading-relaxed line-clamp-2">{p.shortDescription}</p>
            </div>
          </Link>
        ))}
      </div>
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

export default function ProjectDetailClient({ project, more, posts }: ProjectDetailClientProps) {
  return (
    <main>
      <ProjectHero project={project} />
      <ResultsStrip results={project.results} />
      <StorySection project={project} posts={posts} />
      <FeaturesSection features={project.features} />
      {project.gallery.length > 0 && <GallerySection gallery={project.gallery} title={project.title} />}
      {project.testimonial && <TestimonialSection testimonial={project.testimonial} />}
      <FAQSection faqs={project.faqs} title={project.title} />
      <MoreProjectsSection items={more} />
      <ProjectCTA />
    </main>
  );
}
