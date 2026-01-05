import { HeroSection } from "@/components/sections/HeroSection";
import { ClientsMarquee } from "@/components/sections/ClientsMarquee";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { WorkingProcessSection } from "@/components/sections/WorkingProcessSection";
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
      <AboutSection />
      <WorkingProcessSection />
      <ProjectsSection />
      <TestimonialsSection />
      <FAQSection />
      <BlogSection />
      <CTASection />
    </>
  );
}
