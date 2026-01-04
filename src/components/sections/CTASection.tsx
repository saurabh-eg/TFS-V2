"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/button";
import { FadeIn, SlideIn, TextReveal } from "@/components/animations";
import { siteConfig } from "@/config/site";

// ===========================================
// CTA Section - Matching Tekmino Design
// ===========================================

export function CTASection() {
  return (
    <Section
      id="cta"
      background="gradient"
      spacing="xl"
      className="relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gradient Orbs */}
        <motion.div
          className="absolute top-0 right-0 w-150 h-150 rounded-full bg-accent/20 blur-[150px]"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-100 h-100 rounded-full bg-accent/10 blur-[100px]"
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.5) 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Eyebrow */}
        <FadeIn>
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-8"
            whileHover={{ scale: 1.02 }}
          >
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-accent text-sm font-medium">
              Ready to Get Started?
            </span>
          </motion.div>
        </FadeIn>

        {/* Heading */}
        <TextReveal delay={0.1}>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground mb-6 leading-tight">
            Let's Build Something
            <br />
            <span className="text-accent">Amazing Together</span>
          </h2>
        </TextReveal>

        {/* Description */}
        <SlideIn direction="up" delay={0.3}>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Have a project in mind? We'd love to hear about it. Get in touch and 
            let's discuss how we can help bring your vision to life.
          </p>
        </SlideIn>

        {/* CTA Buttons */}
        <SlideIn direction="up" delay={0.4}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button asChild size="xl" className="min-w-50">
              <Link href="/contact">
                Start a Project
                <ArrowUpRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button asChild variant="glass" size="xl" className="min-w-50">
              <Link href="/services">
                Explore Services
              </Link>
            </Button>
          </div>
        </SlideIn>

        {/* Contact Info */}
        <FadeIn delay={0.5}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 pt-8 border-t border-white/10">
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="flex items-center gap-3 text-muted-foreground hover:text-accent transition-colors group"
            >
              <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-accent/50 transition-colors">
                <Mail className="w-4 h-4" />
              </div>
              <span>{siteConfig.contact.email}</span>
            </a>
            <a
              href={`tel:${siteConfig.contact.phone}`}
              className="flex items-center gap-3 text-muted-foreground hover:text-accent transition-colors group"
            >
              <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-accent/50 transition-colors">
                <Phone className="w-4 h-4" />
              </div>
              <span>{siteConfig.contact.phone}</span>
            </a>
          </div>
        </FadeIn>
      </div>
    </Section>
  );
}

export default CTASection;
