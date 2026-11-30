"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Mail, Phone, MapPin, ArrowUpRight, Linkedin, Twitter, Github, Facebook, Instagram, Youtube, BadgeCheck } from "@/components/icons";
import { siteConfig } from "@/config/site";
import { FadeIn, SlideIn } from "@/components/animations";
import { AnimatedButton } from "@/components/ui/animated-button";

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

      <div className="w-full max-w-330 mx-auto px-6 md:px-12 xl:px-16 relative">
        {/* Main Footer */}
        <div className="py-16 lg:py-20 flex flex-col lg:grid lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand Column */}
          <FadeIn className="lg:col-span-1">
            <Link href="/" className="inline-block mb-3 ml-6 lg:ml-12">
              <motion.img
                src="/images/logo/logo-orange-transparent.webp"
                alt="Tech Field Solution Logo"
                className="h-16 md:h-20 lg:h-22 w-auto"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              />
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-3 max-w-sm">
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
                    className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-accent hover:border-transparent transition-all duration-300 group"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={`Follow us on ${platform}`}
                  >
                    <Icon className="w-4 h-4 text-muted-foreground group-hover:text-black transition-colors duration-300" />
                  </motion.a>
                );
              })}
            </div>

            {/* MSME (Udyam) registration. Our own badge: the Ministry's logo
                needs its written permission, so it is not used here. */}
            <a
              href={siteConfig.registrations.udyamVerifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Verify on the Government of India Udyam portal"
              className="mt-5 inline-flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-3 py-2 hover:border-accent/50 transition-colors"
            >
              <BadgeCheck className="w-5 h-5 text-accent shrink-0" aria-hidden="true" />
              <span className="flex flex-col leading-tight">
                <span className="text-xs font-semibold text-foreground">MSME Registered (Udyam)</span>
                <span className="text-[11px] text-muted-foreground tracking-wide">
                  {siteConfig.registrations.udyam}
                </span>
              </span>
            </a>
          </FadeIn>

          {/* Quick Links & Services - Side by Side on Mobile */}
          <div className="flex gap-10 lg:contents">
            {/* Quick Links */}
            <SlideIn direction="up" delay={0.1} className="flex-1">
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
          <SlideIn direction="up" delay={0.2} className="flex-1">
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
          </div>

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
                <Link
                  href="/software-company-kolkata"
                  className="flex items-start gap-3 text-muted-foreground hover:text-accent transition-colors"
                >
                  <MapPin className="w-5 h-5 mt-0.5 shrink-0" />
                  <span className="text-sm">{siteConfig.contact.address}</span>
                </Link>
              </li>
            </ul>

            {/* CTA Button */}
            <div className="mt-6">
              <AnimatedButton href="/contact" size="md">
                Get in Touch
              </AnimatedButton>
            </div>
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
          className="w-full pb-24 sm:pb-8 md:pb-12"
        >
          <h2 className="text-[10vw] md:text-[12vw] lg:text-[10vw] font-heading font-bold text-white/[0.07] leading-none tracking-tighter text-center select-none">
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
    youtube: Youtube,
  };
  return icons[platform.toLowerCase()] || Linkedin;
}

export default Footer;
