import { HeroSection } from "@/components/sections/HeroSection";
import { ClientsMarquee } from "@/components/sections/ClientsMarquee";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WorkingProcessSection } from "@/components/sections/WorkingProcessSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { BlogSection } from "@/components/sections/BlogSection";

/**
 * Homepage — a server component. Each section is its own client component,
 * so the page HTML renders visible at first paint (no loading screen).
 */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ClientsMarquee />
      <ServicesSection />
      <WorkingProcessSection />
      <StatsSection />
      <ProjectsSection />
      <TestimonialsSection />
      <FAQSection />
      <BlogSection />
    </>
  );
}
