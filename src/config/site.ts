/**
 * Site Configuration
 * Central configuration for site metadata and settings
 */

export const siteConfig = {
  name: "Tech Field Solution",
  shortName: "TFS",
  description:
    "Digital Technology & Software Services company enabling businesses to succeed in the digital age with scalable, performance-driven solutions.",
  url: process.env.NEXT_PUBLIC_APP_URL || "https://techfieldsolution.com",
  ogImage: "/images/og/og-default.jpg",
  
  // Contact Information
  contact: {
    email: "info@techfieldsolution.com",
    phone: "+1 (555) 123-4567",
    address: "123 Tech Street, Silicon Valley, CA 94025",
  },
  
  // Social Links
  social: {
    twitter: "https://twitter.com/techfieldsolution",
    linkedin: "https://linkedin.com/company/techfieldsolution",
    github: "https://github.com/techfieldsolution",
    facebook: "https://facebook.com/techfieldsolution",
    instagram: "https://instagram.com/techfieldsolution",
  },
  
  // Business Information
  business: {
    foundedYear: 2020,
    employees: "50+",
    clients: "200+",
    projects: "500+",
    satisfaction: "95%",
  },
  
  // SEO Defaults
  seo: {
    titleTemplate: "%s | Tech Field Solution",
    defaultTitle: "Tech Field Solution - Digital Technology & Software Services",
    defaultDescription:
      "Transform your business with our cutting-edge technology solutions. Web development, mobile apps, AI, cloud solutions, and more.",
    keywords: [
      "software development",
      "web development",
      "mobile app development",
      "AI solutions",
      "cloud services",
      "digital transformation",
      "IT consulting",
      "tech solutions",
    ],
  },
  
  // Theme Colors
  colors: {
    primary: "#d3ed31", // Lime green accent
    background: "#050505",
    backgroundSecondary: "#191a18",
    textPrimary: "#f6f7f7",
    textSecondary: "#bcbdb9",
  },
  
  // Navigation
  mainNav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { 
      label: "Services", 
      href: "/services",
      children: [
        { label: "All Services", href: "/services" },
        { label: "Web Development", href: "/services/web-development" },
        { label: "Mobile Apps", href: "/services/mobile-apps" },
        { label: "AI Solutions", href: "/services/ai-solutions" },
        { label: "Cloud Services", href: "/services/cloud-services" },
      ]
    },
    { 
      label: "Projects", 
      href: "/projects",
      children: [
        { label: "All Projects", href: "/projects" },
        { label: "Case Studies", href: "/projects?type=case-study" },
      ]
    },
    { label: "Blog", href: "/blog" },
    { label: "Team", href: "/team" },
    { label: "Contact", href: "/contact" },
  ],
  
  // Footer Navigation
  footerNav: {
    services: [
      { label: "Web Development", href: "/services/web-development" },
      { label: "Mobile Apps", href: "/services/mobile-apps" },
      { label: "AI & ML", href: "/services/ai-solutions" },
      { label: "Cloud Solutions", href: "/services/cloud-services" },
      { label: "IT Consulting", href: "/services/it-consulting" },
    ],
    company: [
      { label: "About Us", href: "/about" },
      { label: "Our Team", href: "/team" },
      { label: "Careers", href: "/careers" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
    legal: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Cookie Policy", href: "/cookies" },
    ],
  },
} as const;

export type SiteConfig = typeof siteConfig;
