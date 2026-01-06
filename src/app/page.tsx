import { HeroSection } from "@/components/sections/HeroSection";
import { ClientsMarquee } from "@/components/sections/ClientsMarquee";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WorkingProcessSection } from "@/components/sections/WorkingProcessSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { BlogSection } from "@/components/sections/BlogSection";
import { CTASection } from "@/components/sections/CTASection";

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
      <CTASection />
    </>
  );
}
