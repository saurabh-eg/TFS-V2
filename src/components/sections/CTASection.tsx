"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import {
  ArrowUpRight,
  Briefcase,
  Calendar,
  Code2,
  FileText,
  Clock,
} from "lucide-react";
import { Section } from "@/components/layout/Section";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// ===========================================
// Orbiting Data
// ===========================================

// Unified styling for "expert" look - now featuring Previous Client Projects
const orbitItems = [
  { id: "ecommerce", label: "E-Commerce", icon: Briefcase, href: "/projects" },
  { id: "health", label: "Healthcare", icon: Briefcase, href: "/projects" },
  { id: "fintech", label: "Fintech", icon: Briefcase, href: "/projects" },
  { id: "social", label: "Social App", icon: Briefcase, href: "/projects" },
  { id: "realestate", label: "Real Estate", icon: Briefcase, href: "/projects" },
];

export function CTASection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });
  const prefersReducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    // Initial check
    checkMobile();

    // Listener
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Calculate coordinates for orbiting items
  // Radius: 105px for mobile (optimized for no overlap), 240px for desktop
  const getCoordinates = (index: number, total: number, radius: number) => {
    const angle = (index / total) * 2 * Math.PI - Math.PI / 2; // Start from top
    return {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius,
    };
  };

  return (
    <Section
      id="cta"
      background="default"
      spacing="xl"
      className="relative overflow-hidden bg-background"
    >
      <div className="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between min-h-[600px] py-16 lg:py-0 gap-16 lg:gap-20">

        {/* Title Group - Left on Desktop */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center lg:text-left max-w-2xl relative z-20 flex-1 order-1"
        >
          <span className="text-accent text-sm font-bold tracking-widest uppercase mb-4 block">
            Work With Us
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-heading font-bold text-foreground leading-[1.1] tracking-tighter mb-8">
            Don&apos;t Miss Out <br />
            the <span className="opacity-60 italic">Future!</span>
          </h2>
          <p className="text-muted-foreground text-md md:text-lg italic hidden lg:block">
            First client? Get a <span className="text-gold font-bold">FREE HOMEPAGE DEMO</span> to see our magic!
          </p>
        </motion.div>

        {/* Orbit Container - Right on Desktop */}
        <div ref={sectionRef} className="relative w-full max-w-[320px] lg:max-w-[500px] aspect-square flex items-center justify-center order-2 my-8 lg:my-0">

          <div className="relative w-full h-full flex items-center justify-center">
            {/* Ambient Glow */}
            <div className="absolute inset-0 bg-accent/5 rounded-full blur-3xl" />

            {/* Main Orbit Circle (Visual Guide) - Transparent as requested */}
            <div className="absolute inset-0 rounded-full border border-dashed border-transparent pointer-events-none" />

            {/* Inner Decorative Circle - Transparent */}
            <div className="absolute inset-[15%] rounded-full border border-transparent pointer-events-none" />

            {/* Center Button */}
            <motion.div
              className="z-30 w-28 h-28 lg:w-48 lg:h-48 rounded-full bg-background/80 backdrop-blur-md border border-white/10 flex items-center justify-center shadow-2xl relative group"
              whileHover={prefersReducedMotion ? {} : { scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <div className="absolute inset-0 rounded-full border border-accent/20 animate-ping opacity-20" />

              <Link
                href="/contact"
                className="flex flex-col items-center justify-center text-center p-4 w-full h-full"
              >
                <div className="bg-foreground text-background w-8 h-8 lg:w-14 lg:h-14 rounded-full flex items-center justify-center group-hover:bg-accent group-hover:text-background transition-colors duration-300 relative z-10">
                  <ArrowUpRight className="w-4 h-4 lg:w-7 lg:h-7" />
                </div>
                <span className="text-[10px] lg:text-base font-heading font-bold text-foreground group-hover:text-accent transition-all duration-300 opacity-0 max-h-0 group-hover:opacity-100 group-hover:max-h-[60px] overflow-hidden leading-tight mt-0 group-hover:mt-2">
                  Free <br /> Demo <br />
                </span>
              </Link>
            </motion.div>

            {/* Orbiting Items Container - Rotates */}
            <motion.div
              className="absolute inset-0 z-20 pointer-events-none"
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            >
              {orbitItems.map((item, index) => {
                // Defined radius for responsive sizes
                const radiusLg = 240;
                const radiusSm = 114; // Tuned by user

                const coordsLg = getCoordinates(index, orbitItems.length, radiusLg);
                const coordsSm = getCoordinates(index, orbitItems.length, radiusSm);

                return (
                  <motion.div
                    key={item.id}
                    className="absolute left-1/2 top-1/2 -ml-5 -mt-5 lg:-ml-8 lg:-mt-8 pointer-events-auto"
                    initial={false}
                    animate={{
                      x: isMobile ? coordsSm.x : coordsLg.x,
                      y: isMobile ? coordsSm.y : coordsLg.y,
                    }}
                    transition={{
                      duration: 0.5
                    }}
                  >
                    {/* Counter-rotate the icon container to keep it upright */}
                    <motion.div
                      className="group relative flex flex-col items-center"
                      animate={{ rotate: -360 }}
                      transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                    >
                      <Link href={item.href}>
                        <motion.div
                          className="w-10 h-10 lg:w-16 lg:h-16 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer"
                          whileHover={{ scale: 1.2 }}
                        >
                          <item.icon className="w-5 h-5 lg:w-8 lg:h-8 text-muted-foreground group-hover:text-accent transition-colors duration-300" />

                          <div className="absolute -bottom-8 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap bg-background/90 px-2 py-1 rounded-full border border-white/10 backdrop-blur-sm shadow-xl pointer-events-none lg:pointer-events-auto">
                            <span className="text-[10px] lg:text-xs font-medium text-muted-foreground">{item.label}</span>
                          </div>
                        </motion.div>
                      </Link>
                    </motion.div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>

        {/* Mobile Support Text - visible only on mobile/tablet */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 1 }}
          className="text-center px-4 relative z-20 order-3 lg:hidden mt-8"
        >
          <p className="text-muted-foreground text-md italic">
            First client? Get a <span className="text-gold font-bold">FREE HOMEPAGE DEMO</span> to see our magic!
          </p>
        </motion.div>
      </div>
    </Section>
  );
}

export default CTASection;
