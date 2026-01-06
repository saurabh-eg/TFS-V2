"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform, AnimatePresence, type Variants } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  ThumbsUp,
} from "lucide-react";
import { siteConfig } from "@/config/site";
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
    setIsAutoPlaying(false);
    setCurrentSlide((prev) => {
      if (direction === "next") return (prev + 1) % heroSlides.length;
      return (prev - 1 + heroSlides.length) % heroSlides.length;
    });
    // Resume auto-play after 10 seconds
    setTimeout(() => setIsAutoPlaying(true), 10000);
  }, []);

  const currentHero = heroSlides[currentSlide];

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen overflow-hidden bg-background"
      aria-label="Hero section"
    >
      {/* Background Image with Parallax */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.3 : 0.8, ease: [0.16, 1, 0.3, 1] as const }}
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
            {/* Gradient Overlays - Lightened for better image visibility */}
            <div className="absolute inset-0 bg-background/50" />
            <div className="absolute inset-0 bg-linear-to-r from-background/80 via-background/60 to-transparent" />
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



      {/* Main Content Container */}
      <div className="relative z-10 min-h-screen flex flex-col">
        <div className="flex-1 flex items-center">
          {/* Aligned with header: same container padding + matching left margin for logo alignment */}
          <div className="w-full max-w-[1320px] mx-auto px-6 md:px-12 xl:px-16">
            <div className="max-w-3xl pt-36 md:pt-44 pb-40 md:pb-48 ml-6 lg:ml-12">
              {/* Content with staggered animations */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >

                {/* Main Heading with clip-path reveal */}
                <div className="mb-6 md:mb-8">
                  <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5.5rem] font-heading font-bold text-foreground leading-[1.05] tracking-tight">
                    Bridging the Gap Between <br className="hidden lg:block" />
                    <span className="text-transparent bg-clip-text bg-linear-to-r from-white via-white to-white/70">
                      Ideas
                    </span>{" "}
                    and{" "}
                    <span className="text-accent relative inline-block">
                      Digital Reality
                      <svg
                        className="absolute w-full h-3 -bottom-1 left-0 text-accent/30"
                        viewBox="0 0 100 10"
                        preserveAspectRatio="none"
                      >
                        <path
                          d="M0 5 Q 50 10 100 5"
                          stroke="currentColor"
                          strokeWidth="3"
                          fill="none"
                        />
                      </svg>
                    </span>
                    .
                  </h1>
                </div>

                {/* Description */}
                <motion.p
                  variants={itemVariants}
                  className="text-base md:text-lg lg:text-xl text-muted-foreground max-w-lg mb-8 md:mb-10 leading-relaxed"
                >
                  Transform your business with cutting-edge technology solutions tailored
                  to your unique needs, ensuring scalable growth and operational excellence.
                </motion.p>

                {/* CTA Button - Arrow expands from left, arrow stays right */}
                <motion.div variants={itemVariants}>
                  <Link
                    href="/services"
                    className="group inline-flex items-center relative"
                    onMouseEnter={() => setIsAutoPlaying(false)}
                    onMouseLeave={() => setIsAutoPlaying(true)}
                  >
                    {/* Orange Pill Background */}
                    <span className="absolute inset-0 bg-accent rounded-full" />
                    {/* Text - turns white on hover */}
                    <motion.span
                      className="relative z-30 pl-14 md:pl-16 pr-6 md:pr-8 py-3 md:py-4 text-background font-semibold text-sm md:text-base transition-all duration-300 group-hover:text-foreground group-hover:scale-[1.02] group-hover:-translate-x-3"
                    >
                      Explore More
                    </motion.span>
                    {/* Dark Arrow - expands from LEFT to right, arrow stays on right */}
                    <span
                      className="absolute left-0 top-0 bottom-0 z-20 w-12 md:w-14 bg-background rounded-full flex items-center justify-end pr-3 border-2 border-accent transition-all duration-500 ease-out group-hover:w-[calc(100%-4px)] group-hover:right-[2px]"
                    >
                      <ArrowUpRight className="w-5 h-5 text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Link>
                </motion.div>
              </motion.div>

              {/* Slider Navigation */}
              <motion.div
                className="flex items-center gap-3 mt-12 md:mt-16"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <motion.button
                  onClick={() => handleSlideChange("prev")}
                  className="w-10 h-10 md:w-11 md:h-11 rounded-full border border-white/20 flex items-center justify-center text-foreground/70 hover:border-accent hover:text-accent transition-colors duration-200"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-5 h-5" />
                </motion.button>
                <motion.button
                  onClick={() => handleSlideChange("next")}
                  className="w-10 h-10 md:w-11 md:h-11 rounded-full border border-white/20 flex items-center justify-center text-foreground/70 hover:border-accent hover:text-accent transition-colors duration-200"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-5 h-5" />
                </motion.button>


              </motion.div>
            </div>
          </div>
        </div>

        {/* Feature Cards - Bottom Right */}
        <div className="absolute bottom-16 right-0 z-20 hidden lg:flex pr-16 pb-8">
          <div className="flex gap-4">
            {featureCards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.8 + index * 0.15,
                  duration: 0.8,
                  ease: [0.16, 1, 0.3, 1] as const,
                }}
                className="w-64 lg:w-72 xl:w-80 p-5 lg:p-6 bg-[var(--color-background-darker)] rounded-2xl transition-all duration-300 border border-white/5"
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-accent flex items-center justify-center shrink-0 border border-accent"
                  >
                    <card.icon className="w-5 h-5 lg:w-6 lg:h-6 text-background" strokeWidth={2} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base lg:text-lg font-heading font-semibold text-white mb-1">
                      {card.title}
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed line-clamp-2">
                      {card.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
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
