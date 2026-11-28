import { HeroSection } from "@/components/sections/HeroSection";
import { ClientsMarquee } from "@/components/sections/ClientsMarquee";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WorkingProcessSection } from "@/components/sections/WorkingProcessSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { BlogSection } from "@/components/sections/BlogSection";
import { services } from "@/content/services";
import { getAllProjects } from "@/lib/content/projects";
import { getBlogCards } from "@/lib/content/cards";
import { categoryLabelByValue } from "@/app/projects/project-items";
import { faqs } from "@/content/faqs";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  // Title and description come from the root layout defaults (siteConfig.seo).
  alternates: { canonical: siteConfig.url },
};

/**
 * Homepage — a server component, built as static HTML. Each section is a
 * client component; their content comes from the content files, so every
 * card and link is in the HTML (no loading in the browser).
 */
export default function HomePage() {
  const serviceCards = services.slice(0, 6).map((s) => ({
    _id: s.slug,
    slug: s.slug,
    title: s.title,
    shortDescription: s.shortDescription,
    icon: s.icon,
  }));

  const projectCards = getAllProjects()
    .slice(0, 4)
    .map((p) => ({
      _id: p.slug,
      slug: p.slug,
      title: p.title,
      // Card badge: the industry reads better to buyers than the raw type ("web")
      category: p.industry || categoryLabelByValue[p.category] || p.category,
      shortDescription: p.shortDescription,
      technologies: p.technologies,
      coverImage: p.coverImage,
      featured: p.featured,
    }));

  const blogCards = getBlogCards()
    .slice(0, 4)
    .map((p) => ({ _id: p.slug, ...p }));

  // The homepage FAQ section shows these questions, so they can be marked up.
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <HeroSection />
      <ClientsMarquee />
      <ServicesSection services={serviceCards} />
      <WorkingProcessSection />
      <StatsSection />
      <ProjectsSection projects={projectCards} />
      <TestimonialsSection />
      <FAQSection />
      <BlogSection posts={blogCards} />
    </>
  );
}
