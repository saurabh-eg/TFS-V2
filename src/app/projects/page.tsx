"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ExternalLink, ArrowRight, Filter, X } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { AnimatedButton } from "@/components/ui/animated-button";
import { Card, CardImage } from "@/components/ui/card";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { fetchApi } from "@/lib/api/client";

// ===========================================
// Projects Data
// ===========================================

const categories = [
  { value: "all", label: "All Projects" },
  { value: "web", label: "Web Development" },
  { value: "mobile", label: "Mobile Apps" },
  { value: "ai", label: "AI & ML" },
  { value: "cloud", label: "Cloud Solutions" },
  { value: "design", label: "UI/UX Design" },
];

const categoryLabelByValue = Object.fromEntries(
  categories.map((category) => [category.value, category.label])
);

const projects = [
  {
    slug: "ecommerce-platform",
    title: "E-Commerce Platform",
    category: "web",
    categoryLabel: "Web Development",
    description: "A full-featured e-commerce platform with real-time inventory management, secure payment processing, and AI-powered product recommendations.",
    image: "/images/projects/project-1.webp",
    technologies: ["Next.js", "Node.js", "MongoDB", "Stripe"],
    client: "FashionHub",
    year: "2024",
    featured: true,
    liveUrl: "https://example.com/ecommerce",
  },
  {
    slug: "healthcare-app",
    title: "Healthcare Mobile App",
    category: "mobile",
    categoryLabel: "Mobile Development",
    description: "Patient-centric healthcare app enabling appointment booking, telemedicine consultations, health tracking, and medication reminders.",
    image: "/images/projects/project-2.webp",
    technologies: ["React Native", "Firebase", "HealthKit"],
    client: "MediCare Plus",
    year: "2024",
    featured: true,
    liveUrl: "https://example.com/healthcare-app",
  },
  {
    slug: "ai-analytics",
    title: "AI Analytics Dashboard",
    category: "ai",
    categoryLabel: "AI & Machine Learning",
    description: "Intelligent analytics platform with predictive insights, automated reporting capabilities, and natural language query processing.",
    image: "/images/projects/project-3.webp",
    technologies: ["Python", "TensorFlow", "React", "D3.js"],
    client: "DataDrive Inc",
    year: "2023",
    featured: true,
    liveUrl: "https://example.com/ai-analytics",
  },
  {
    slug: "fintech-solution",
    title: "FinTech Solution",
    category: "cloud",
    categoryLabel: "Cloud Solutions",
    description: "Secure financial technology platform with real-time transaction processing, fraud detection, and compliance automation.",
    image: "/images/projects/project-4.webp",
    technologies: ["AWS", "Kubernetes", "Node.js", "PostgreSQL"],
    client: "PaySecure",
    year: "2023",
    featured: false,
    liveUrl: "https://example.com/fintech",
  },
  {
    slug: "restaurant-ordering",
    title: "Restaurant Ordering System",
    category: "mobile",
    categoryLabel: "Mobile Development",
    description: "Cross-platform mobile app for restaurant ordering, table reservations, loyalty rewards, and contactless payment.",
    image: "/images/projects/project-1.webp",
    technologies: ["Flutter", "Firebase", "Stripe"],
    client: "FoodieApp",
    year: "2024",
    featured: false,
    liveUrl: "https://example.com/restaurant-app",
  },
  {
    slug: "real-estate-portal",
    title: "Real Estate Portal",
    category: "web",
    categoryLabel: "Web Development",
    description: "Comprehensive property listing platform with virtual tours, mortgage calculator, and AI-powered property matching.",
    image: "/images/projects/project-2.webp",
    technologies: ["Next.js", "Prisma", "PostgreSQL", "Three.js"],
    client: "PropSearch",
    year: "2023",
    featured: false,
    liveUrl: "https://example.com/real-estate",
  },
  {
    slug: "supply-chain-ai",
    title: "Supply Chain AI",
    category: "ai",
    categoryLabel: "AI & Machine Learning",
    description: "AI-powered supply chain optimization system with demand forecasting, inventory management, and route optimization.",
    image: "/images/projects/project-3.webp",
    technologies: ["Python", "PyTorch", "FastAPI", "AWS"],
    client: "LogiTech Solutions",
    year: "2024",
    featured: false,
    liveUrl: "https://example.com/supply-chain",
  },
  {
    slug: "banking-app-redesign",
    title: "Banking App Redesign",
    category: "design",
    categoryLabel: "UI/UX Design",
    description: "Complete redesign of a banking app with improved UX, accessibility, and modern design system implementation.",
    image: "/images/projects/project-4.webp",
    technologies: ["Figma", "Principle", "Design System"],
    client: "SecureBank",
    year: "2024",
    featured: false,
    liveUrl: "https://example.com/banking-app",
  },
];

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

function ProjectsHero() {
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
          // Our Work
        </span>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-tight mb-6">
          Featured{" "}
          <span className="text-gold">Projects</span>
        </h1>
        <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
          Explore our portfolio of successful projects that showcase our expertise
          in delivering exceptional digital solutions across various industries.
        </p>
      </motion.div>
    </Section>
  );
}

// ===========================================
// Filter Section
// ===========================================

function FilterSection({
  activeFilter,
  onFilterChange
}: {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}) {
  const { ref, opacity, y, prefersReducedMotion } = useScrollAnimation();

  return (
    <Section background="secondary" spacing="sm" className="py-6 md:py-8">
      <motion.div
        ref={ref}
        style={prefersReducedMotion ? {} : { opacity, y }}
        className="flex flex-nowrap overflow-x-auto md:flex-wrap md:justify-center justify-start gap-3 pb-4 md:pb-0 px-4 md:px-0 -mx-4 md:mx-0 snap-x [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
      >
        {categories.map((category) => (
          <button
            key={category.value}
            onClick={() => onFilterChange(category.value)}
            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap shrink-0 snap-center ${activeFilter === category.value
              ? "bg-accent text-background shadow-lg shadow-accent/20"
              : "bg-card-dark border border-white/10 text-muted-foreground hover:text-foreground hover:bg-white/5"
              }`}
          >
            {category.label}
          </button>
        ))}
      </motion.div>
    </Section>
  );
}

// ===========================================
// Project Card Component
// ===========================================

interface ProjectCardProps {
  project: typeof projects[0];
  index: number;
}

function ProjectCard({ project, index }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "start 0.7"],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [60, 0]);

  const handleCardClick = () => {
    router.push(`/projects/${project.slug}`);
  };

  return (
    <motion.div
      ref={cardRef}
      style={prefersReducedMotion ? {} : { opacity, y }}
      layout
      className="h-full"
    >
      <motion.div
        initial="rest"
        whileHover="hover"
        animate="rest"
        className="h-full"
      >
        <Card
          variant="interactive"
          padding="none"
          className="overflow-hidden h-full flex flex-col group border-0 shadow-lg hover:shadow-2xl hover:shadow-gold/5 transition-all duration-500 bg-card-dark/40"
          onClick={handleCardClick}
        >
          {/* Project Image */}
          <CardImage aspectRatio="video" className="relative overflow-hidden">
            <motion.div
              className="absolute inset-0"
              variants={{
                rest: { scale: 1, transition: { duration: 0.5, ease: "easeInOut" } },
                hover: { scale: 1.1, transition: { duration: 0.8, ease: "easeOut" } },
              }}
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover"
              />
            </motion.div>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

            {/* Hover Buttons */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center gap-4 px-4"
              initial="rest"
              variants={{
                rest: { opacity: 0 },
                hover: { opacity: 1, transition: { duration: 0.3 } },
              }}
            >
              {/* View Details Button - Triggered by Parent Click */}
              <motion.div
                className="px-5 py-2.5 bg-gold text-black rounded-full font-semibold shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 pointer-events-none"
                variants={{
                  rest: { y: 20, opacity: 0, scale: 0.8 },
                  hover: { y: 0, opacity: 1, scale: 1, transition: { duration: 0.4, type: "spring", stiffness: 300, damping: 20 } },
                }}
              >
                View Details
              </motion.div>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                >
                  <motion.div
                    className="p-2.5 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-accent hover:scale-110 active:scale-95 transition-all duration-300"
                    variants={{
                      rest: { y: 20, opacity: 0, scale: 0.8 },
                      hover: { y: 0, opacity: 1, scale: 1, transition: { duration: 0.4, delay: 0.1, type: "spring", stiffness: 300, damping: 20 } },
                    }}
                    title="Live Preview"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </motion.div>
                </a>
              )}
            </motion.div>

            {/* Category Badge */}
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 bg-black/50 backdrop-blur-md rounded-full text-xs font-medium text-gold border border-gold/20 uppercase tracking-wider">
                {project.categoryLabel}
              </span>
            </div>

            {/* Featured Badge */}
            {project.featured && (
              <div className="absolute top-4 right-4">
                <span className="px-3 py-1 bg-gold text-black rounded-full text-xs font-bold uppercase tracking-wider shadow-lg">
                  Featured
                </span>
              </div>
            )}
          </CardImage>

          {/* Project Info */}
          <div className="p-6 flex flex-col flex-1 relative">
            <h3 className="text-xl font-heading font-bold text-foreground mb-2 group-hover:text-gold transition-colors duration-300">
              {project.title}
            </h3>

            <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-1 line-clamp-2">
              {project.description}
            </p>

            {/* Technologies */}
            <div className="flex flex-wrap gap-2 mb-4">
              {project.technologies.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-[10px] uppercase font-medium tracking-wide bg-white/5 border border-white/5 rounded text-muted-foreground group-hover:border-gold/20 group-hover:text-gold/80 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
}

// ===========================================
// Projects Grid
// ===========================================

function ProjectsGrid({ filter, items }: { filter: string; items: typeof projects }) {
  const filteredProjects = filter === "all"
    ? items
    : items.filter((project) => project.category === filter);

  return (
    <Section background="secondary" spacing="none" className="pb-10 pt-8">
      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </motion.div>
      </AnimatePresence>

      {filteredProjects.length === 0 && (
        <div className="text-center py-16">
          <p className="text-muted-foreground text-lg">No projects found in this category.</p>
        </div>
      )}
    </Section>
  );
}

// ===========================================
// CTA Section
// ===========================================

function ProjectsCTA() {
  const { ref, opacity, y, prefersReducedMotion } = useScrollAnimation();

  return (
    <Section background="default" spacing="none" className="pt-0 pb-20">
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
            Have a Project in <span className="text-accent">Mind</span>?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-10">
            Let&apos;s discuss how we can bring your vision to life.
            Our team is ready to create something amazing together.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <AnimatedButton href="/contact" size="md">
              Start a Project
            </AnimatedButton>
            <AnimatedButton href="/services" size="md" variant="outline">
              Our Services
            </AnimatedButton>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}

// ===========================================
// Main Projects Page
// ===========================================

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [projectItems, setProjectItems] = useState(projects);

  useEffect(() => {
    let isMounted = true;

    async function loadProjects() {
      try {
        const payload = await fetchApi<{ items: any[] }>("/api/projects?limit=100");

        const loadedProjects = payload.items.map((project: any, index: number) => ({
          slug: project.slug,
          title: project.title,
          category: project.category,
          categoryLabel: categoryLabelByValue[project.category] || project.category,
          description: project.shortDescription || project.description,
          image: project.coverImage || project.image || `/images/projects/project-${(index % 4) + 1}.webp`,
          technologies: project.technologies || [],
          client: project.client || "",
          year: project.year || new Date(project.createdAt || Date.now()).getFullYear().toString(),
          featured: Boolean(project.featured),
          liveUrl: project.liveUrl || "",
        }));

        if (isMounted && loadedProjects.length > 0) {
          setProjectItems(loadedProjects);
        }
      } catch {
        // Keep fallback content if the API is unavailable.
      }
    }

    loadProjects();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <main>
      <ProjectsHero />
      <FilterSection activeFilter={activeFilter} onFilterChange={setActiveFilter} />
      <ProjectsGrid filter={activeFilter} items={projectItems} />
      <ProjectsCTA />
    </main>
  );
}
