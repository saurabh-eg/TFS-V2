"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Linkedin,
  Twitter,
  Github,
  Facebook,
  Instagram,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { FadeIn, SlideIn } from "@/components/animations";

// ===========================================
// Types
// ===========================================

interface FooterLink {
  label: string;
  href: string;
}

// ===========================================
// Footer Component
// ===========================================

export function Footer() {
  const currentYear = new Date().getFullYear();
  const footerRef = useRef<HTMLElement>(null);
  
  // Scroll animation for big text
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });
  
  const bigTextY = useTransform(scrollYProgress, [0.5, 1], [200, 0]);
  const bigTextOpacity = useTransform(scrollYProgress, [0.5, 0.8], [0, 1]);
  
  // Cast footer nav items
  const companyLinks = siteConfig.footerNav.company as unknown as FooterLink[];
  const serviceLinks = siteConfig.footerNav.services as unknown as FooterLink[];
  const legalLinks = siteConfig.footerNav.legal as unknown as FooterLink[];

  return (
    <footer ref={footerRef} className="relative bg-secondary overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* Gradient Accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-accent/50 to-transparent" />

      <div className="w-full max-w-330 mx-auto px-6 md:px-12 xl:px-16 relative">
        {/* Main Footer */}
        <div className="py-16 lg:py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand Column */}
          <FadeIn className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2 group mb-6">
              <motion.div
                className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center"
                whileHover={{ scale: 1.05, rotate: 5 }}
                transition={{ duration: 0.2 }}
              >
                <span className="text-background font-heading font-bold text-xl">
                  T
                </span>
              </motion.div>
              <span className="text-xl font-heading font-bold text-foreground">
                {siteConfig.name}
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6 max-w-sm">
              {siteConfig.description}
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {Object.entries(siteConfig.social).map(([platform, url]) => {
                if (!url) return null;
                const Icon = getSocialIcon(platform);
                return (
                  <motion.a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-muted-foreground hover:text-accent hover:border-accent/50 hover:bg-accent/10 transition-all duration-300"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={`Follow us on ${platform}`}
                  >
                    <Icon className="w-4 h-4" />
                  </motion.a>
                );
              })}
            </div>
          </FadeIn>

          {/* Quick Links */}
          <SlideIn direction="up" delay={0.1}>
            <h4 className="text-foreground font-heading font-semibold text-lg mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {companyLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-muted-foreground hover:text-accent transition-colors text-sm inline-flex items-center gap-1 group"
                  >
                    {item.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-200" />
                  </Link>
                </li>
              ))}
            </ul>
          </SlideIn>

          {/* Services */}
          <SlideIn direction="up" delay={0.2}>
            <h4 className="text-foreground font-heading font-semibold text-lg mb-6">
              Services
            </h4>
            <ul className="space-y-3">
              {serviceLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-muted-foreground hover:text-accent transition-colors text-sm inline-flex items-center gap-1 group"
                  >
                    {item.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-200" />
                  </Link>
                </li>
              ))}
            </ul>
          </SlideIn>

          {/* Contact Info */}
          <SlideIn direction="up" delay={0.3}>
            <h4 className="text-foreground font-heading font-semibold text-lg mb-6">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-start gap-3 text-muted-foreground hover:text-accent transition-colors group"
                >
                  <Mail className="w-5 h-5 mt-0.5 shrink-0" />
                  <span className="text-sm">{siteConfig.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="flex items-start gap-3 text-muted-foreground hover:text-accent transition-colors group"
                >
                  <Phone className="w-5 h-5 mt-0.5 shrink-0" />
                  <span className="text-sm">{siteConfig.contact.phone}</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-muted-foreground">
                  <MapPin className="w-5 h-5 mt-0.5 shrink-0" />
                  <span className="text-sm">{siteConfig.contact.address}</span>
                </div>
              </li>
            </ul>

            {/* CTA Button */}
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 bg-accent/10 border border-accent/30 text-accent rounded-lg hover:bg-accent hover:text-background transition-all duration-300 text-sm font-medium group"
            >
              Get in Touch
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </SlideIn>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-white/10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-muted-foreground text-sm">
              © {currentYear} {siteConfig.name}. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              {legalLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Big Brand Text with Scroll Animation */}
      <div className="w-full max-w-330 mx-auto px-6 md:px-12 xl:px-16 overflow-hidden">
        <motion.div
          style={{ y: bigTextY, opacity: bigTextOpacity }}
          className="w-full pb-8 md:pb-12"
        >
          <h2 className="text-[15vw] md:text-[12vw] lg:text-[10vw] font-heading font-bold text-white/[0.07] leading-none tracking-tighter text-center select-none">
            TechFieldSolution
          </h2>
        </motion.div>
      </div>
    </footer>
  );
}

// ===========================================
// Helper Function
// ===========================================

function getSocialIcon(platform: string) {
  const icons: Record<string, typeof Linkedin> = {
    linkedin: Linkedin,
    twitter: Twitter,
    github: Github,
    facebook: Facebook,
    instagram: Instagram,
  };
  return icons[platform.toLowerCase()] || Linkedin;
}

export default Footer;
