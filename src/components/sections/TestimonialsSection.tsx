"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Section, SectionHeader } from "@/components/layout/Section";
import { Card } from "@/components/ui/card";
import { FadeIn, SlideIn } from "@/components/animations";

// ===========================================
// Testimonials Section - Matching Tekmino Design
// ===========================================

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <Section id="testimonials" spacing="lg" withGradient>
      <div className="max-w-4xl mx-auto">
        <FadeIn>
          <SectionHeader
            eyebrow="Testimonials"
            title="What Our Clients Say"
            description="Don't just take our word for it. Here's what our clients have to say about working with us."
          />
        </FadeIn>

        {/* Testimonial Slider */}
        <SlideIn direction="up" delay={0.2}>
          <div className="relative">
            {/* Main Card */}
            <Card variant="glass" padding="lg" className="relative overflow-hidden">
              {/* Quote Icon */}
              <div className="absolute top-6 left-6 opacity-20">
                <Quote className="w-16 h-16 text-accent" />
              </div>

              {/* Testimonial Content */}
              <div className="relative z-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="text-center px-4 md:px-12 py-8"
                  >
                    {/* Stars */}
                    <div className="flex items-center justify-center gap-1 mb-6">
                      {[...Array(testimonials[currentIndex].rating)].map(
                        (_, i) => (
                          <Star
                            key={i}
                            className="w-5 h-5 fill-accent text-accent"
                          />
                        )
                      )}
                    </div>

                    {/* Quote */}
                    <blockquote className="text-xl md:text-2xl text-foreground font-medium leading-relaxed mb-8">
                      "{testimonials[currentIndex].content}"
                    </blockquote>

                    {/* Author */}
                    <div className="flex flex-col items-center">
                      {/* Avatar Placeholder */}
                      <div className="w-16 h-16 rounded-full bg-accent/20 border-2 border-accent flex items-center justify-center mb-4">
                        <span className="text-xl font-heading font-bold text-accent">
                          {testimonials[currentIndex].name.charAt(0)}
                        </span>
                      </div>
                      <div className="text-foreground font-semibold text-lg">
                        {testimonials[currentIndex].name}
                      </div>
                      <div className="text-muted-foreground text-sm">
                        {testimonials[currentIndex].role},{" "}
                        {testimonials[currentIndex].company}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </Card>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <motion.button
                onClick={prevTestimonial}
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
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? "w-8 bg-accent"
                        : "bg-white/20 hover:bg-white/40"
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <motion.button
                onClick={nextTestimonial}
                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-muted-foreground hover:text-accent hover:border-accent/50 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </SlideIn>
      </div>
    </Section>
  );
}

// ===========================================
// Testimonials Data
// ===========================================

const testimonials = [
  {
    content:
      "Tech Field Solution transformed our business with a cutting-edge web application. Their expertise and dedication exceeded our expectations. The team was responsive, professional, and delivered on time.",
    name: "Sarah Johnson",
    role: "CEO",
    company: "Digital Ventures Inc",
    rating: 5,
  },
  {
    content:
      "Working with this team was an absolute pleasure. They understood our vision and brought it to life with exceptional attention to detail. Our mobile app has received outstanding feedback from users.",
    name: "Michael Chen",
    role: "Product Manager",
    company: "InnovateTech",
    rating: 5,
  },
  {
    content:
      "The AI-powered analytics dashboard they built has revolutionized how we make decisions. The insights we now have access to have directly contributed to a 40% increase in operational efficiency.",
    name: "Emily Rodriguez",
    role: "CTO",
    company: "DataDriven Corp",
    rating: 5,
  },
  {
    content:
      "From concept to deployment, the team at Tech Field Solution delivered a world-class e-commerce platform. Their technical skills combined with their business understanding made them the perfect partner.",
    name: "David Thompson",
    role: "Founder",
    company: "RetailNext",
    rating: 5,
  },
];

export default TestimonialsSection;
