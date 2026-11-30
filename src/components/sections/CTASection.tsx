"use client";

import Link from "next/link";
import { motion, useInView, useMotionValue, useTransform, useAnimationFrame, useScroll } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ArrowUpRight } from "@/components/icons";
import { Section } from "@/components/layout/Section";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// ===========================================
// Orbiting Data
// ===========================================

// Unified styling for "expert" look - now featuring Previous Client Projects
const orbitItems = [
  // Only industries we have real case studies for.
  { id: "edtech", label: "EdTech", icon: ArrowUpRight, href: "/projects/semesterexamcom" },
  { id: "health", label: "Healthcare", icon: ArrowUpRight, href: "/projects/doctorhelp" },
  { id: "travel", label: "Travel & Tourism", icon: ArrowUpRight, href: "/projects/daytourguides" },
  { id: "religious", label: "Religious Services", icon: ArrowUpRight, href: "/projects/visittemples" },
  { id: "home", label: "Home Services", icon: ArrowUpRight, href: "/projects/worksani" },
];

export function CTASection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });
  const prefersReducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  // Scroll Progress for Parallax
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const titleY = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const orbitY = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const bgColor = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    ["rgba(var(--background), 0)", "rgba(var(--accent), 0.03)", "rgba(var(--background), 0)"]
  );

  // Animation State
  const [isPaused, setIsPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const rotation = useMotionValue(0);
  const inverseRotation = useTransform(rotation, (v) => -v);

  // Animation Loop
  useAnimationFrame((time, delta) => {
    if (!isPaused && !prefersReducedMotion) {
      const speed = 0.01; // Speed factor
      const newRotation = (rotation.get() + speed * delta) % 360;
      rotation.set(newRotation);

      // Calculate active index (Item at Top)
      const step = 360 / orbitItems.length;
      const currentRot = newRotation;
      let closestIndex = 0;
      let minDist = 360;

      orbitItems.forEach((_, idx) => {
        const itemAngle = idx * step;
        const totalAngle = (currentRot + itemAngle) % 360;
        const dist = Math.min(Math.abs(totalAngle), Math.abs(totalAngle - 360));
        if (dist < minDist) {
          minDist = dist;
          closestIndex = idx;
        }
      });

      if (closestIndex !== activeIndex) {
        setActiveIndex(closestIndex);
      }
    }
  });

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, [activeIndex]);

  const getCoordinates = (index: number, total: number, radius: number) => {
    const angle = (index / total) * 2 * Math.PI - Math.PI / 2;
    return {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius,
      initialAngle: (index / total) * 360
    };
  };

  const text = "Don't Miss Out the Future!";
  const words = text.split(" ");

  return (
    <Section
      id="cta"
      background="default"
      spacing="xl"
      className="relative overflow-hidden bg-background pt-0 lg:pt-24"
    >
      <div ref={containerRef} className="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between lg:min-h-150 pb-16 pt-0 lg:py-0 gap-10 lg:gap-20">

        {/* Title Group - Left on Desktop */}
        <motion.div
          style={{ y: titleY }}
          className="text-center lg:text-left max-w-2xl relative z-20 flex-1 order-1"
        >
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-accent text-sm font-bold tracking-widest uppercase mb-4 block"
          >
            Work With Us
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-heading font-bold text-foreground leading-[1.1] tracking-tighter mb-8 overflow-hidden">
            {words.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.8,
                  delay: i * 0.1,
                  ease: [0.16, 1, 0.3, 1]
                }}
                className={`inline-block mr-2 ${word === "Future!" ? "text-gold" : ""}`}
              >
                {word}{" "}
                {i === 2 && <br className="hidden md:inline" />}
              </motion.span>
            ))}
          </h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
            className="text-muted-foreground text-md md:text-lg italic hidden lg:block"
          >
            First client? Get a <span className="text-gold font-bold">FREE HOMEPAGE DEMO</span> to see our magic!
          </motion.p>
        </motion.div>

        {/* Orbit Container - Right on Desktop */}
        <motion.div
          ref={sectionRef}
          style={{ y: orbitY }}
          initial={{ opacity: 0, scale: 0.7, rotate: -15, y: 100 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="relative w-full max-w-125 aspect-square hidden lg:flex items-center justify-center order-2"
        >

          <div
            className="relative w-full h-full flex items-center justify-center group/orbit"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Ambient Glow - Removed */}

            {/* Main Orbit Circle (Visual Guide) - Transparent as requested */}
            <div className="absolute inset-0 rounded-full border border-dashed border-transparent pointer-events-none" />

            {/* Inner Decorative Circle - Transparent */}
            <div className="absolute inset-[15%] rounded-full border border-transparent pointer-events-none" />

            {/* Center Button */}
            <motion.div
              className="cta-center-btn z-30 w-28 h-28 lg:w-48 lg:h-48 rounded-full bg-background/80 backdrop-blur-md flex items-center justify-center shadow-2xl relative group peer/center"
              whileHover={prefersReducedMotion ? {} : { scale: 1.05 }}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <div className="absolute inset-0 rounded-full border border-accent/20 animate-ping opacity-20" />

              <Link
                href="/contact"
                className="flex flex-col items-center justify-center text-center p-4 w-full h-full"
              >
                <div className="bg-gold text-background w-8 h-8 lg:w-14 lg:h-14 rounded-full flex items-center justify-center transition-all duration-300 relative z-10 group-hover:scale-110 group-hover:bg-accent">
                  <ArrowUpRight className="w-4 h-4 lg:w-7 lg:h-7" />
                </div>
                <span className="absolute top-[70%] text-[10px] lg:text-base font-heading font-bold text-foreground group-hover:text-accent transition-opacity duration-200 opacity-0 group-hover:opacity-100 leading-tight">
                  Free <br /> Demo <br />
                </span>
              </Link>
            </motion.div>

            {/* Orbiting Items Container - Rotates */}
            <motion.div
              className="absolute inset-0 z-20 pointer-events-none"
              style={{ rotate: rotation }}
            >
              {orbitItems.map((item, index) => {
                // Defined radius for responsive sizes
                const radiusLg = 240;
                const radiusSm = 114;

                const coordsLg = getCoordinates(index, orbitItems.length, radiusLg);
                const coordsSm = getCoordinates(index, orbitItems.length, radiusSm);

                const isActive = index === activeIndex;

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
                    {/* Counter-rotate to keep upright */}
                    <motion.div
                      className="group relative flex flex-col items-center"
                      style={{ rotate: inverseRotation }}
                    >
                      <Link href={item.href}>
                        <motion.div
                          className={`w-10 h-10 lg:w-16 lg:h-16 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer ${isActive ? 'scale-110 border-accent' : 'scale-100'}`}
                        >
                          <item.icon className={`w-5 h-5 lg:w-8 lg:h-8 transition-colors duration-300 ${isActive ? 'text-accent' : 'text-muted-foreground group-hover:text-accent'}`} />

                          {/* Card - Show if Active OR Hovered */}
                          <div
                            className={`absolute left-1/2 -translate-x-1/2 w-32 transition-all duration-300 bg-card-dark/95 p-3 rounded-xl border border-white/10 backdrop-blur-md shadow-2xl pointer-events-none lg:pointer-events-auto flex flex-col items-center gap-1 text-center z-50
                              bottom-[calc(100%+1rem)] lg:bottom-auto lg:top-[calc(100%+1rem)]
                              ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 lg:-translate-y-2 group-hover:opacity-100 group-hover:translate-y-0'}
                            `}
                          >
                            <span className="text-xs font-bold text-foreground text-center leading-tight">{item.label}</span>
                            <span className="text-[10px] text-accent font-medium flex items-center gap-1">
                              View Project <ArrowUpRight className="w-2.5 h-2.5" />
                            </span>
                          </div>
                        </motion.div>
                      </Link>
                    </motion.div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </motion.div>

        {/* Phones and tablets: the orbit needs room, so the industries are plain links instead. */}
        <div className="lg:hidden order-2 w-full max-w-md flex flex-col items-center gap-6">
          <div className="flex flex-wrap justify-center gap-3">
            {orbitItems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-card-dark/60 px-4 py-2 text-sm font-medium text-foreground hover:border-gold/40 hover:text-gold transition-colors"
              >
                {item.label}
                <ArrowUpRight className="w-3.5 h-3.5 text-accent" />
              </Link>
            ))}
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-black hover:bg-accent transition-colors"
          >
            Get a Free Demo <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Support Text - visible only on mobile/tablet */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center px-4 relative z-20 order-3 lg:hidden"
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
