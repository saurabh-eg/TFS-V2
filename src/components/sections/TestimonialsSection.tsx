"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import Image from "next/image";
import { Quote, ChevronLeft, ChevronRight, Star, Play, X } from "lucide-react";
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
  videoUrl?: string;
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
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);
  const [isVideoLoading, setIsVideoLoading] = useState(true);

  const handlePlayVideo = () => {
    setIsVideoLoading(true);
    setIsPlayerOpen(true);
  };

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

      <div className="max-w-5xl mx-auto relative">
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
            <Card variant="glass" padding="none" className="relative overflow-hidden bg-card-dark/30 border border-white/5 backdrop-blur-md rounded-3xl">
              {/* Testimonial Content */}
              <div className="relative z-10 w-full">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={currentIndex}
                    custom={direction}
                    variants={prefersReducedMotion ? {} : cardVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="w-full"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-12 items-stretch text-left">
                      {/* Left Side: Client Image/Video (Col 5) */}
                      <div className="md:col-span-5 relative min-h-[320px] md:min-h-[480px] overflow-hidden">
                        {currentTestimonial.image ? (
                          <Image
                            src={currentTestimonial.image}
                            alt={currentTestimonial.clientName}
                            fill
                            sizes="(max-width: 768px) 100vw, 33vw"
                            priority={currentIndex === 0}
                            className="object-cover"
                          />
                        ) : (
                          /* Fallback clean neutral dark background with initial letter */
                          <div className="absolute inset-0 bg-[#0e0f0c] flex flex-col items-center justify-center p-6 border-r border-white/5">
                            <span className="text-9xl font-heading font-black text-[#bcbdb9]/10 select-none uppercase">
                              {currentTestimonial.clientName.charAt(0)}
                            </span>
                          </div>
                        )}
                        
                        {/* Video play overlay if videoUrl is present */}
                        {currentTestimonial.videoUrl && (
                          <div 
                            className="absolute inset-0 bg-black/30 hover:bg-black/45 transition-colors duration-300 flex items-center justify-center cursor-pointer group/play"
                            onClick={handlePlayVideo}
                          >
                            <motion.button 
                              className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center shadow-2xl relative"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.95 }}
                              aria-label="Play video testimonial"
                            >
                              {/* Subtle white pulse ring */}
                              <span className="absolute inset-0 rounded-full bg-white/40 animate-ping duration-1000 opacity-75"></span>
                              <Play className="w-6 h-6 fill-black ml-1 relative z-10 text-black" />
                            </motion.button>
                          </div>
                        )}
                      </div>

                      {/* Right Side: Quote and Bio (Col 7) */}
                      <div className="md:col-span-7 flex flex-col justify-between p-8 md:p-12 lg:p-14 xl:p-16 space-y-8 bg-black/20">
                        {/* Quote Content */}
                        <div className="space-y-6">
                          {/* Stars rating (Optional, render if present) */}
                          {currentTestimonial.rating && (
                            <div className="flex items-center gap-1">
                              {[...Array(currentTestimonial.rating)].map((_, i) => (
                                <Star key={i} className="w-4 h-4 fill-[#EB7416] text-[#EB7416]" />
                              ))}
                            </div>
                          )}

                          <blockquote className="text-lg md:text-xl lg:text-2xl text-[#e2e3df] font-light leading-relaxed font-sans">
                            &ldquo;{currentTestimonial.content}&rdquo;
                          </blockquote>
                        </div>

                        {/* Client Info Stack - Left Aligned */}
                        <div className="space-y-1 pt-4 border-t border-white/5">
                          <div className="text-white font-bold text-xl tracking-tight">
                            {currentTestimonial.clientName}
                          </div>
                          {currentTestimonial.company && (
                            <div className="text-[#EB7416] font-semibold text-sm">
                              {currentTestimonial.company}
                            </div>
                          )}
                          {currentTestimonial.clientRole && (
                            <div className="text-[#bcbdb9] text-sm">
                              {currentTestimonial.clientRole}
                            </div>
                          )}
                        </div>
                      </div>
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

      {/* Video Player Modal */}
      <AnimatePresence>
        {isPlayerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 md:p-6"
            onClick={() => setIsPlayerOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-full max-w-4xl aspect-video bg-black rounded-2xl overflow-hidden border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={() => setIsPlayerOpen(false)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 text-white hover:bg-black/80 hover:text-[#EB7416] transition-colors"
                aria-label="Close video player"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Video Content */}
              <div className="w-full h-full relative">
                {isVideoLoading && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/80 z-20">
                    <div className="w-12 h-12 border-4 border-[#EB7416]/20 border-t-[#EB7416] rounded-full animate-spin"></div>
                  </div>
                )}
                {renderVideoContent(currentTestimonial.videoUrl, () => setIsVideoLoading(false))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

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

// Helper to render video content from YouTube, Vimeo, or direct link
function renderVideoContent(url?: string, onLoad?: () => void) {
  if (!url) return null;

  const getYouTubeId = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? match[2] : null;
  };

  const getVimeoId = (url: string) => {
    const regExp = /vimeo\.com\/(?:channels\/(?:\w+\/)?|groups\/([^\/]*)\/videos\/|album\/(\d+)\/video\/|video\/|)(\d+)(?:$|\/|\?)/;
    const match = url.match(regExp);
    return match ? match[3] : null;
  };

  const youtubeId = getYouTubeId(url);
  if (youtubeId) {
    return (
      <iframe
        src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1`}
        title="YouTube video player"
        className="w-full h-full border-0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        onLoad={onLoad}
      />
    );
  }

  const vimeoId = getVimeoId(url);
  if (vimeoId) {
    return (
      <iframe
        src={`https://player.vimeo.com/video/${vimeoId}?autoplay=1`}
        title="Vimeo video player"
        className="w-full h-full border-0"
        allow="autoplay; fullscreen; picture-in-picture"
        allowFullScreen
        onLoad={onLoad}
      />
    );
  }

  return (
    <video
      src={url}
      controls
      autoPlay
      className="w-full h-full object-contain"
      onCanPlay={onLoad}
    />
  );
}

export default TestimonialsSection;
