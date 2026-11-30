"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform, AnimatePresence, type Variants } from "framer-motion";
import { Lightbulb, ThumbsUp } from "@/components/icons";
import { siteConfig } from "@/config/site";
import { AnimatedButton } from "@/components/ui/animated-button";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// ===========================================
// Hero Slides Data
// ===========================================

const heroSlides = [
  {
    id: 1,
    badge: "Fast & Reliable IT Solution",
    headline: ["Next IT Solution", "for Futures."],
    description: "Comprehensive IT support, monitoring & digital solution maintenance ensure for more smooth.",
    image: "/images/hero/hero-bg-1.webp",
  },
  {
    id: 2,
    badge: "Innovative Technology Partner",
    headline: ["Digital Excellence", "Delivered."],
    description: "Transform your business with cutting-edge technology solutions tailored to your unique needs.",
    image: "/images/hero/hero-bg-2.webp",
  },
  {
    id: 3,
    badge: "Your Success, Our Mission",
    headline: ["Building Tomorrow's", "Solutions Today."],
    description: "From concept to deployment, we create scalable solutions that drive business growth.",
    image: "/images/hero/hero-bg-3.webp",
  },
];

const featureCards = [
  {
    icon: ThumbsUp,
    title: "Proven Record",
    description: "With a portfolio of successful projects and satisfied clients.",
  },
  {
    icon: Lightbulb,
    title: "Tailored Solutions",
    description: "Our services are customized to meet your business needs.",
  },
];

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
  exit: { opacity: 0, transition: { duration: 0.3 } },
} satisfies Variants;

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  },
} satisfies Variants;

const headlineVariants = {
  hidden: { opacity: 0, y: 40, clipPath: "inset(100% 0% 0% 0%)" },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    clipPath: "inset(0% 0% 0% 0%)",
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1] as const,
      delay: 0.15 + i * 0.1,
    },
  }),
} satisfies Variants;

const socialIconVariants = {
  rest: { scale: 1, borderColor: "rgba(255,255,255,0.2)" },
  hover: {
    scale: 1.15,
    borderColor: "#d3ed31",
    transition: { duration: 0.2, ease: "easeOut" as const },
  },
} satisfies Variants;

// ===========================================
// Hero Section Component
// ===========================================

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", prefersReducedMotion ? "0%" : "25%"]);
  const backgroundScale = useTransform(scrollYProgress, [0, 1], [1, prefersReducedMotion ? 1 : 1.1]);

  // Auto-play slider with pause on user interaction
  useEffect(() => {
    if (!isAutoPlaying || prefersReducedMotion) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, prefersReducedMotion]);

  const handleSlideChange = useCallback((direction: "next" | "prev") => {
    // setIsAutoPlaying(false); // No need to pause as it's default false now
    setCurrentSlide((prev) => {
      if (direction === "next") return (prev + 1) % heroSlides.length;
      return (prev - 1 + heroSlides.length) % heroSlides.length;
    });
  }, []);

  const currentHero = heroSlides[currentSlide];

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen overflow-hidden bg-background"
      aria-label="Hero section"
    >
      {/* Background Image with Parallax and Ken Burns Effect.
          initial={false}: the first slide is visible at first paint; later slides still cross-fade. */}
      <AnimatePresence initial={false}>
        <motion.div
          key={currentSlide}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{
            opacity: { duration: 1.5, ease: "easeInOut" },
            scale: { duration: 6, ease: "easeOut" }
          }}
        >
          <motion.div
            className="absolute inset-0 will-change-transform"
            style={{ y, scale: backgroundScale }}
          >
            <Image
              src={currentHero.image}
              alt="Hero background"
              fill
              sizes="100vw"
              className="object-cover object-center"
              priority
            />
            {/* Solid Overlays */}
            <div className="absolute inset-0 bg-background/60" />
            <div className="absolute inset-0 bg-background/40" />
            {/* Subtle noise texture */}
            <div
              className="absolute inset-0 opacity-[0.015] mix-blend-overlay"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
              }}
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Floating Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        <motion.div
          className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full bg-accent/5 blur-3xl"
          animate={{
            x: [0, 30, 0],
            y: [0, -20, 0],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/3 left-1/4 w-48 h-48 rounded-full bg-gold/5 blur-3xl"
          animate={{
            x: [0, -20, 0],
            y: [0, 30, 0],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />
      </div>



      {/* Main Content Container */}
      <div className="relative z-10 min-h-screen flex flex-col">
        <div className="flex-1 flex items-center">
          {/* Aligned with header: same container padding + matching left margin for logo alignment */}
          <div className="w-full max-w-330 mx-auto px-6 md:px-12 xl:px-16">
            <div className="max-w-5xl pt-28 md:pt-44 pb-10 md:pb-48">
              {/* Hero text renders visible in the server HTML (it is the LCP element), so no entrance animation */}
              <motion.div
                variants={containerVariants}
                initial={false}
                animate="visible"
              >

                {/* Main Heading with clip-path reveal */}
                <div className="mb-6 md:mb-8">
                  <p className="text-gold text-sm md:text-base font-medium tracking-wider uppercase mb-4">
                    Bridging Ideas to Digital Reality
                  </p>
                  <h1 className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl xl:text-7xl font-heading font-bold text-foreground leading-[1.05] tracking-tight">
                    Web, Mobile & AI Development <br />
                    <span className="text-accent">
                      for Growing Businesses
                    </span>
                  </h1>
                </div>

                {/* Description */}
                <motion.p
                  variants={itemVariants}
                  className="text-base md:text-lg lg:text-xl text-muted-foreground max-w-lg mb-8 md:mb-10 leading-relaxed"
                >
                  We design, build and grow websites, mobile apps and AI products for startups
                  and businesses in the US, UK, Europe, the Gulf and India, from first idea to
                  launch, SEO and ads.
                </motion.p>

                {/* CTA Button */}
                <motion.div variants={itemVariants}>
                  <AnimatedButton
                    href="/contact"
                    size="md"
                  >
                    Get a Fixed Quote
                  </AnimatedButton>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Feature Cards - Mobile: stacked below the button (in the flow, so they never cover it); Desktop: bottom right */}
        <div className="relative pb-10 md:pb-0 md:absolute md:bottom-20 lg:bottom-24 left-0 right-0 z-20">
          <div className="w-full max-w-330 mx-auto px-4 sm:px-6 md:px-12 xl:px-16">
            <div className="flex flex-col md:flex-row gap-3 md:gap-4 justify-center lg:justify-end">
              {featureCards.map((card, index) => (
                <motion.div
                  key={card.title}
                  initial={false}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.8 + index * 0.15,
                    duration: 0.8,
                    ease: [0.16, 1, 0.3, 1] as const,
                  }}
                  className={`group relative overflow-hidden max-w-xs md:max-w-none w-full md:w-64 lg:w-72 xl:w-80 p-4 md:p-5 lg:p-6 bg-background-darker/95 backdrop-blur-sm rounded-xl md:rounded-2xl transition-all duration-300 md:border md:border-white/10 ${index === 0 ? 'active-card' : ''}`}
                >
                  {/* Animated Background Overlay (Center Sweep) - First card active on mobile */}
                  <div className={`absolute inset-0 bg-gold z-0 transform transition-transform duration-500 ease-out origin-center rounded-xl md:rounded-2xl ${index === 0 ? 'scale-100 md:scale-0 md:group-hover:scale-100' : 'scale-0 group-hover:scale-100'}`} />

                  <div className="relative z-10 flex items-center md:items-start gap-3 md:gap-4">
                    <div
                      className={`w-10 h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 rounded-full flex items-center justify-center shrink-0 transition-colors duration-300 ${index === 0 ? 'bg-black md:bg-gold md:group-hover:bg-black border-black md:border-gold md:group-hover:border-black' : 'bg-gold group-hover:bg-black border border-gold group-hover:border-black'}`}
                    >
                      <card.icon className={`w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 transition-colors duration-300 ${index === 0 ? 'text-gold md:text-black md:group-hover:text-gold' : 'text-black group-hover:text-gold'}`} strokeWidth={2} />
                    </div>
                    <div className="min-w-0">
                      <h3 className={`text-sm md:text-base lg:text-lg font-heading font-semibold mb-0.5 md:mb-1 transition-colors duration-300 ${index === 0 ? 'text-black md:text-white md:group-hover:text-black' : 'text-white group-hover:text-black'}`}>
                        {card.title}
                      </h3>
                      <p className={`text-xs md:text-sm leading-relaxed line-clamp-2 transition-colors duration-300 ${index === 0 ? 'text-black/80 md:text-gray-400 md:group-hover:text-black/80' : 'text-gray-400 group-hover:text-black/80'}`}>
                        {card.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      {/* <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10 z-30">
        <motion.div
          className="h-full bg-accent origin-left"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: prefersReducedMotion ? 0.1 : 6, ease: "linear" }}
          key={currentSlide}
          style={{ transformOrigin: "left" }}
        />
      </div> */}
    </section>
  );
}

export default HeroSection;
