"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Section, SectionHeader } from "@/components/layout/Section";
import { Card } from "@/components/ui/card";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// ===========================================
// Testimonial type from API
// ===========================================

interface TestimonialItem {
  _id: string;
  content: string;
  clientName: string;
  clientRole?: string;
  company?: string;
  rating?: number;
  image?: string;
  featured?: boolean;
  isActive?: boolean;
  order?: number;
}

// ===========================================
// Animation Variants
// ===========================================

const cardVariants = {
  enter: (direction: number) => ({
    y: direction > 0 ? 60 : -60,
    opacity: 0,
    scale: 0.95,
  }),
  center: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
  exit: (direction: number) => ({
    y: direction < 0 ? 60 : -60,
    opacity: 0,
    scale: 0.95,
    transition: {
      duration: 0.4,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  }),
} satisfies Variants;

const starVariants = {
  hidden: { scale: 0, opacity: 0 },
  visible: (i: number) => ({
    scale: 1,
    opacity: 1,
    transition: {
      duration: 0.3,
      delay: 0.1 + i * 0.08,
      ease: "backOut" as const,
    },
  }),
} satisfies Variants;

const avatarVariants = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { duration: 0.4, ease: "backOut" as const },
  },
  hover: {
    scale: 1.05,
    transition: { duration: 0.2 },
  },
} satisfies Variants;

const quoteVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] as const },
  },
} satisfies Variants;

// ===========================================
// Testimonials Section Component
// ===========================================

export function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [[page, direction], setPage] = useState([0, 0]);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    async function fetchTestimonials() {
      try {
        const res = await fetch("/api/testimonials");
        if (!res.ok) throw new Error("Failed to fetch testimonials");
        const json = await res.json();
        setTestimonials(json.data?.items ?? []);
      } catch {
        setTestimonials([]);
      } finally {
        setLoading(false);
      }
    }
    fetchTestimonials();
  }, []);

  const paginate = useCallback((newDirection: number) => {
    if (testimonials.length === 0) return;
    const newIndex = (currentIndex + newDirection + testimonials.length) % testimonials.length;
    setCurrentIndex(newIndex);
    setPage([newIndex, newDirection]);
  }, [currentIndex, testimonials.length]);

  const goToSlide = useCallback((index: number) => {
    const direction = index > currentIndex ? 1 : -1;
    setCurrentIndex(index);
    setPage([index, direction]);
  }, [currentIndex]);

  // Auto-advance testimonials
  useEffect(() => {
    if (prefersReducedMotion || testimonials.length === 0) return;
    const interval = setInterval(() => {
      paginate(1);
    }, 8000);
    return () => clearInterval(interval);
  }, [paginate, prefersReducedMotion, testimonials.length]);

  const currentTestimonial = testimonials[currentIndex];

  // Loading state

  if (loading) {
    return (
      <Section id="testimonials" spacing="sm">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12 lg:mb-16">
          <div>
            <span className="text-gold text-sm font-medium tracking-wider uppercase mb-4 block">
              // Testimonials
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground leading-tight">
              What Our <span className="text-gold">Clients</span> Say.
            </h2>
          </div>
        </div>
        <div className="max-w-4xl mx-auto">
          <div className="bg-card-dark/40 border border-white/5 rounded-2xl min-h-96 animate-pulse p-12 flex flex-col items-center justify-center">
            <div className="h-5 w-32 bg-white/10 rounded mb-6" />
            <div className="h-4 w-full max-w-lg bg-white/5 rounded mb-3" />
            <div className="h-4 w-3/4 max-w-lg bg-white/5 rounded mb-3" />
            <div className="h-4 w-1/2 max-w-lg bg-white/5 rounded mb-8" />
            <div className="h-16 w-16 bg-white/10 rounded-full mb-4" />
            <div className="h-4 w-32 bg-white/10 rounded mb-2" />
            <div className="h-3 w-24 bg-white/5 rounded" />
          </div>
        </div>
      </Section>
    );
  }

  // Empty state
  if (testimonials.length === 0 || !currentTestimonial) {
    return null;
  }

  return (
    <Section
      id="testimonials"
      spacing="sm"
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
            // Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground leading-tight">
            What Our{" "}
            <span className="text-gold">Clients</span> Say.
          </h2>
          <p className="text-muted-foreground text-base md:text-lg mt-4 max-w-2xl">
            Don't just take our word for it. Here's what our clients have to say about working with us.
          </p>
        </motion.div>
      </div>

      <div className="max-w-4xl mx-auto relative">
        {/* Background Marquee Text */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] pointer-events-none select-none overflow-hidden z-0 opacity-[0.03]">
          <div className="flex whitespace-nowrap gap-20 animate-marquee-slow">
            <span className="text-[200px] font-heading font-black border-text-accent uppercase">Clients Feedback</span>
            <span className="text-[200px] font-heading font-black border-text-accent uppercase">Clients Feedback</span>
          </div>
        </div>

        {/* Testimonial Slider */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="relative z-10"
        >
          <div className="relative">
            {/* Main Card */}
            <Card variant="glass" padding="lg" className="relative overflow-hidden min-h-96 bg-card-dark/40 border border-white/5 backdrop-blur-md">
              {/* Decorative Quote Icon */}
              <motion.div
                className="absolute top-6 left-6 opacity-10"
                animate={{
                  rotate: [0, 5, 0],
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Quote className="w-20 h-20 text-accent" />
              </motion.div>

              {/* Testimonial Content */}
              <div className="relative z-10">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={currentIndex}
                    custom={direction}
                    variants={prefersReducedMotion ? {} : cardVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="text-center px-6 md:px-12 py-6 md:py-8"
                  >
                    {/* Stars with staggered animation */}
                    <div className="flex items-center justify-center gap-1 mb-6">
                      {[...Array(currentTestimonial.rating || 5)].map((_, i) => (
                        <motion.div
                          key={i}
                          custom={i}
                          variants={prefersReducedMotion ? {} : starVariants}
                          initial="hidden"
                          animate="visible"
                        >
                          <Star className="w-5 h-5 fill-accent text-accent" />
                        </motion.div>
                      ))}
                    </div>

                    {/* Quote */}
                    <motion.blockquote
                      variants={prefersReducedMotion ? {} : quoteVariants}
                      initial="hidden"
                      animate="visible"
                      className="text-lg md:text-xl lg:text-2xl text-foreground font-medium leading-relaxed mb-8"
                    >
                      &ldquo;{currentTestimonial.content}&rdquo;
                    </motion.blockquote>

                    {/* Author */}
                    <div className="flex flex-col items-center">
                      {/* Avatar with glow effect */}
                      <motion.div
                        variants={prefersReducedMotion ? {} : avatarVariants}
                        initial="hidden"
                        animate="visible"
                        whileHover="hover"
                        className="w-16 h-16 rounded-full bg-accent/20 border-2 border-accent flex items-center justify-center mb-4 cursor-pointer"
                      >
                        <span className="text-xl font-heading font-bold text-accent">
                          {currentTestimonial.clientName.charAt(0)}
                        </span>
                      </motion.div>
                      <motion.div
                        className="text-foreground font-semibold text-lg"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                      >
                        {currentTestimonial.clientName}
                      </motion.div>
                      <motion.div
                        className="text-muted-foreground text-sm"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.35 }}
                      >
                        {currentTestimonial.clientRole}{currentTestimonial.company ? `, ${currentTestimonial.company}` : ""}
                      </motion.div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </Card>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              {/* Previous Button */}
              <motion.button
                onClick={() => paginate(-1)}
                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-muted-foreground hover:text-accent hover:border-accent/50 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </motion.button>

              {/* Dots Indicator */}
              <div className="flex items-center gap-2">
                {testimonials.map((_, index) => (
                  <motion.button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${index === currentIndex
                      ? "w-8 bg-accent"
                      : "w-2 bg-white/20 hover:bg-white/40"
                      }`}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label={`Go to testimonial ${index + 1}`}
                    aria-current={index === currentIndex ? "true" : "false"}
                  />
                ))}
              </div>

              {/* Next Button */}
              <motion.button
                onClick={() => paginate(1)}
                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-muted-foreground hover:text-accent hover:border-accent/50 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
      <style jsx>{`
        .border-text-accent {
          -webkit-text-stroke: 2px var(--color-accent, #d3ed31);
          color: transparent;
        }
        @keyframes marquee-slow {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee-slow {
          animation: marquee-slow 40s linear infinite;
        }
      `}</style>
    </Section>
  );
}

export default TestimonialsSection;
