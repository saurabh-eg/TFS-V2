"use client";

import { useState } from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { ClientsMarquee } from "@/components/sections/ClientsMarquee";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WorkingProcessSection } from "@/components/sections/WorkingProcessSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { BlogSection } from "@/components/sections/BlogSection";
import { LoadingScreen } from "@/components/ui/loading-screen";
import { motion } from "framer-motion";

export function HomePageClient() {
    const [isLoaded, setIsLoaded] = useState(false);

    return (
        <>
            <LoadingScreen onLoadingComplete={() => setIsLoaded(true)} />

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: isLoaded ? 1 : 0 }}
                transition={{ duration: 0.3 }}
            >
                <HeroSection />
                <ClientsMarquee />
                <ServicesSection />
                <WorkingProcessSection />
                <StatsSection />
                <ProjectsSection />
                <TestimonialsSection />
                <FAQSection />
                <BlogSection />
            </motion.div>
        </>
    );
}
