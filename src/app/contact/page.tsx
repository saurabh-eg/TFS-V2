"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  Loader2,
  Twitter,
  Linkedin,
  Github,
  Facebook,
  Instagram,
  Youtube
} from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// ===========================================
// Types
// ===========================================

interface FormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

// ===========================================
// Animation Hook
// ===========================================

function useScrollAnimation() {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.7"],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [60, 0]);

  return { ref, opacity, y, prefersReducedMotion };
}

// ===========================================
// Contact Info Data
// ===========================================

const contactInfo = [
  {
    icon: Mail,
    label: "Email Us",
    value: siteConfig.contact.email,
    href: `mailto:${siteConfig.contact.email} `,
  },
  {
    icon: Phone,
    label: "Call Us",
    value: siteConfig.contact.phone,
    href: `tel:${siteConfig.contact.phone.replace(/\s/g, "")} `,
  },
  {
    icon: MapPin,
    label: "Visit Us",
    value: siteConfig.contact.address,
    href: "https://maps.google.com/?q=Techno+city+Garia+Kolkata",
  },
  {
    icon: Clock,
    label: "Working Hours",
    value: "Mon - Fri: 9:00 AM - 6:00 PM",
    href: null,
  },
];

const serviceOptions = [
  { value: "", label: "Select a service" },
  { value: "web-development", label: "Web Development" },
  { value: "mobile-app-development", label: "Mobile App Development" },
  { value: "ui-ux-design", label: "UI/UX Design" },
  { value: "ai-development", label: "AI Development" },
  { value: "cloud-devops", label: "Cloud & DevOps" },
  { value: "seo", label: "SEO Services" },
  { value: "social-media-marketing", label: "Social Media Marketing" },
  { value: "google-meta-ads", label: "Google & Meta Ads" },
  { value: "domain-hosting-email", label: "Domain, Hosting & Email" },
  { value: "dlt-registration", label: "DLT Registration" },
  { value: "other", label: "Other" },
];

// ===========================================
// Hero Section
// ===========================================

function ContactHero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section background="default" spacing="none" className="pt-32 md:pt-40 pb-8 md:pb-12">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReducedMotion ? 0.1 : 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="text-center max-w-3xl mx-auto"
      >
        <span className="text-gold text-sm font-medium tracking-wider uppercase mb-4 block">
          {"// Get in Touch"}
        </span>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-tight mb-6">
          Let&apos;s Start a{" "}
          <span className="text-accent">Conversation</span>
        </h1>
        <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
          Have a project in mind? We&apos;d love to hear from you. Send us a message
          and we&apos;ll respond as soon as possible.
        </p>
      </motion.div>
    </Section>
  );
}

// ===========================================
// Contact Form Component
// ===========================================

function ContactForm() {
  const { ref, opacity, y, prefersReducedMotion } = useScrollAnimation();
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (formData.phone && !/^[\d\s+()-]{10,}$/.test(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      setIsSuccess(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        message: "",
      });
    } catch {
      setSubmitError("Something went wrong. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  if (isSuccess) {
    return (
      <motion.div
        ref={ref}
        style={prefersReducedMotion ? {} : { opacity, y }}
        className="bg-card-dark border border-white/5 rounded-2xl p-8 lg:p-12 text-center"
      >
        <div className="w-20 h-20 mx-auto rounded-full bg-green-500/20 flex items-center justify-center mb-6">
          <CheckCircle className="w-10 h-10 text-green-500" />
        </div>
        <h3 className="text-2xl font-heading font-bold text-foreground mb-4">
          Message Sent Successfully!
        </h3>
        <p className="text-muted-foreground mb-8">
          Thank you for reaching out. We&apos;ll get back to you within 24 hours.
        </p>
        <Button
          onClick={() => setIsSuccess(false)}
          className="bg-gold hover:bg-gold/90 text-background font-semibold shadow-none hover:shadow-none hover:translate-y-0"
        >
          Send Another Message
        </Button>
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={ref}
      style={prefersReducedMotion ? {} : { opacity, y }}
    >
      <form
        onSubmit={handleSubmit}
        className="bg-card-dark border border-white/5 rounded-2xl p-8 lg:p-12"
      >
        <h2 className="text-2xl font-heading font-bold text-foreground mb-8">
          Send Us a Message
        </h2>

        <div className="space-y-6">
          {/* Name & Email Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                className={`w-full px-4 py-3 bg-background border ${errors.name ? "border-red-500" : "border-white/10"
                  } rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors`}
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                className={`w-full px-4 py-3 bg-background border ${errors.email ? "border-red-500" : "border-white/10"
                  } rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors`}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>
          </div>

          {/* Phone & Service Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 1234567890"
                className={`w-full px-4 py-3 bg-background border ${errors.phone ? "border-red-500" : "border-white/10"
                  } rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors`}
              />
              {errors.phone && (
                <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
              )}
            </div>

            {/* Service */}
            <div>
              <label htmlFor="service" className="block text-sm font-medium text-foreground mb-2">
                Service Interested In
              </label>
              <div className="relative">
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-background border border-white/10 rounded-lg text-foreground focus:outline-none focus:border-gold transition-colors appearance-none cursor-pointer pr-10"
                >
                  {serviceOptions.map((option) => (
                    <option key={option.value} value={option.value} className="bg-[#050505] text-gold py-2" style={{ backgroundColor: '#050505', color: '#e5b941' }}>
                      {option.label}
                    </option>
                  ))}
                </select>
                {/* Custom Dropdown Arrow */}
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                  <svg className="w-5 h-5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Message */}
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
              Your Message <span className="text-red-500">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us about your project..."
              rows={5}
              className={`w-full px-4 py-3 bg-background border ${errors.message ? "border-red-500" : "border-white/10"
                } rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors resize-none`}
            />
            {errors.message && (
              <p className="text-red-500 text-sm mt-1">{errors.message}</p>
            )}
          </div>

          {/* Submit Error */}
          {submitError && (
            <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-500 text-sm">
              {submitError}
            </div>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gold hover:bg-gold/90 text-background font-semibold py-4 h-auto text-base shadow-none hover:shadow-none hover:translate-y-0"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send className="w-5 h-5 mr-2" />
                Send Message
              </>
            )}
          </Button>
        </div>
      </form>
    </motion.div>
  );
}

// ===========================================
// Contact Info Sidebar
// ===========================================

function ContactInfo() {
  const { ref, opacity, y, prefersReducedMotion } = useScrollAnimation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <motion.div
      ref={ref}
      style={prefersReducedMotion ? {} : { opacity, y }}
      className="space-y-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <h2 className="text-2xl font-heading font-bold text-foreground mb-4">
          Contact Information
        </h2>
        <p className="text-muted-foreground">
          Reach out through any of these channels. We typically respond within 24 hours.
        </p>
      </motion.div>

      <motion.div
        className="space-y-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {contactInfo.map((info, index) => (
          <motion.div
            key={info.label}
            variants={itemVariants}
            className="flex items-start gap-4 p-4 bg-card-dark rounded-xl hover:bg-card-dark/80 transition-colors duration-300"
          >
            <info.icon className="w-6 h-6 text-accent" />
            <div>
              <p className="text-sm text-muted-foreground mb-1">{info.label}</p>
              {info.href ? (
                <a
                  href={info.href}
                  target={info.href.startsWith("http") ? "_blank" : undefined}
                  rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="text-foreground font-medium hover:text-accent transition-colors"
                >
                  {info.value}
                </a>
              ) : (
                <p className="text-foreground font-medium">{info.value}</p>
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Social Links */}
      <div className="pt-6 border-t border-white/10">
        <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
          Follow Us
        </h3>
        <div className="flex gap-3">
          <a
            href={siteConfig.social.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-lg bg-card-dark flex items-center justify-center border border-white/10 hover:bg-accent hover:border-transparent transition-all duration-300 group"
            aria-label="Follow us on Twitter"
          >
            <Twitter className="w-5 h-5 text-muted-foreground group-hover:text-black transition-colors duration-300" />
          </a>
          <a
            href={siteConfig.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-lg bg-card-dark flex items-center justify-center border border-white/10 hover:bg-accent hover:border-transparent transition-all duration-300 group"
            aria-label="Follow us on LinkedIn"
          >
            <Linkedin className="w-5 h-5 text-muted-foreground group-hover:text-black transition-colors duration-300" />
          </a>
          <a
            href={siteConfig.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-lg bg-card-dark flex items-center justify-center border border-white/10 hover:bg-accent hover:border-transparent transition-all duration-300 group"
            aria-label="Follow us on GitHub"
          >
            <Github className="w-5 h-5 text-muted-foreground group-hover:text-black transition-colors duration-300" />
          </a>
          <a
            href={siteConfig.social.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-lg bg-card-dark flex items-center justify-center border border-white/10 hover:bg-accent hover:border-transparent transition-all duration-300 group"
            aria-label="Follow us on Facebook"
          >
            <Facebook className="w-5 h-5 text-muted-foreground group-hover:text-black transition-colors duration-300" />
          </a>
          <a
            href={siteConfig.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-lg bg-card-dark flex items-center justify-center border border-white/10 hover:bg-accent hover:border-transparent transition-all duration-300 group"
            aria-label="Follow us on Instagram"
          >
            <Instagram className="w-5 h-5 text-muted-foreground group-hover:text-black transition-colors duration-300" />
          </a>
          <a
            href={siteConfig.social.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-lg bg-card-dark flex items-center justify-center border border-white/10 hover:bg-accent hover:border-transparent transition-all duration-300 group"
            aria-label="Follow us on YouTube"
          >
            <Youtube className="w-5 h-5 text-muted-foreground group-hover:text-black transition-colors duration-300" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}

// ===========================================
// Main Contact Page
// ===========================================

export default function ContactPage() {
  return (
    <main>
      <ContactHero />

      <Section background="secondary" spacing="lg">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Form - Takes 3 columns */}
          <div className="lg:col-span-3">
            <ContactForm />
          </div>

          {/* Info Sidebar - Takes 2 columns */}
          <div className="lg:col-span-2">
            <ContactInfo />
          </div>
        </div>
      </Section>
    </main>
  );
}
