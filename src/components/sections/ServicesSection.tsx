"use client";

import Link from "next/link";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ChevronRight } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { AnimatedButton } from "@/components/ui/animated-button";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// ===========================================
// Service type from API
// ===========================================

interface ServiceItem {
  _id: string;
  title: string;
  shortDescription?: string;
  description?: string;
  slug?: string;
  icon?: string;
  href?: string;
  order?: number;
  isActive?: boolean;
}

// ===========================================
// Services Section Component
// ===========================================

export function ServicesSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });
  const prefersReducedMotion = useReducedMotion();
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchServices() {
      try {
        const res = await fetch("/api/services");
        if (!res.ok) throw new Error("Failed to fetch services");
        const json = await res.json();
        setServices(json.data?.items ?? []);
      } catch {
        setServices([]);
      } finally {
        setLoading(false);
      }
    }
    fetchServices();
  }, []);

  return (
    <Section
      id="services"
      background="default"
      spacing="md"
    >
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12 lg:mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: prefersReducedMotion ? 0.1 : 0.6 }}
        >
          <span className="text-gold text-sm font-medium tracking-wider uppercase mb-4 block">
            // Our Services
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground leading-tight">
            Services That Drive{" "}
            <span className="text-gold">Results</span>.
          </h2>
        </motion.div>

        {/* Explore More Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mt-6 lg:mt-0"
        >
          <AnimatedButton href="/services" size="md">
            Explore More
          </AnimatedButton>
        </motion.div>
      </div>

      {/* Services Grid */}
      <div
        ref={containerRef}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {loading ? (
          // Loading skeleton
          Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-full min-h-70 bg-card-dark rounded-2xl border border-white/5 animate-pulse p-6 lg:p-8"
            >
              <div className="h-6 w-16 bg-white/10 rounded mb-6 mt-6" />
              <div className="h-5 w-3/4 bg-white/10 rounded mb-4" />
              <div className="h-4 w-full bg-white/5 rounded mb-2" />
              <div className="h-4 w-2/3 bg-white/5 rounded" />
            </div>
          ))
        ) : (
          services.map((service, index) => (
            <ServiceCard
              key={service._id || service.title}
              service={service}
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
// Service Card Component
// ===========================================

interface ServiceCardProps {
  service: ServiceItem;
  index: number;
  prefersReducedMotion: boolean;
}

function ServiceCard({ service, index, prefersReducedMotion }: ServiceCardProps) {
  const cardIndex = String(index + 1).padStart(2, "0");
  const cardRef = useRef<HTMLDivElement>(null);
  const serviceHref = service.href || (service.slug ? `/services/${service.slug}` : "/services");
  const description = service.shortDescription || service.description || "";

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
      <Link href={serviceHref} className="block h-full">
        <div className={`group h-full min-h-70 bg-card-dark rounded-2xl border border-white/5 transition-all duration-300 relative overflow-hidden ${index === 0 ? 'first-card-active' : ''}`}>
          {/* Animated Background Overlay (Center Sweep) - Active by default for first card */}
          <div className={`absolute inset-0 bg-gold z-0 transform transition-transform duration-500 ease-out origin-center rounded-2xl ${index === 0 ? 'scale-100' : 'scale-0 group-hover:scale-100'}`} />

          {/* Card Number - Dark Square Box with rounded corners */}
          <div className="absolute top-0 right-0 w-16 h-16 bg-card-dark rounded-tr-2xl rounded-bl-2xl flex items-center justify-center z-10">
            <span className="text-gold text-sm font-medium">
              {cardIndex}.
            </span>
          </div>

          {/* Main Content Area */}
          <div className="relative z-10 h-full p-6 lg:p-8 flex flex-col rounded-2xl transition-all duration-300">
            {/* Title - fixed height for 2 lines */}
            <h3 className={`text-xl lg:text-2xl font-heading font-semibold mb-4 mt-6 transition-colors duration-300 pr-12 min-h-14 lg:min-h-16 ${index === 0 ? 'text-black' : 'text-foreground group-hover:text-black'}`}>
              {service.title}
            </h3>

            {/* Description */}
            <p className={`text-sm lg:text-base leading-relaxed grow mb-6 transition-colors duration-300 ${index === 0 ? 'text-black/80' : 'text-muted-foreground group-hover:text-black/80'}`}>
              {description}
            </p>

            {/* Learn More Link */}
            <div className={`flex items-center gap-1 transition-colors duration-300 mt-auto ${index === 0 ? 'text-black' : 'text-gold group-hover:text-black'}`}>
              <span className="text-sm font-medium">Learn more</span>
              <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default ServicesSection;
