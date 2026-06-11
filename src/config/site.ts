/**
 * Site Configuration
 * Central configuration for site metadata and settings
 */

export const siteConfig = {
  name: "Tech Field Solution",
  shortName: "TFS",
  description:
    "Digital Technology & Software Services company enabling businesses to succeed in the digital age with scalable, performance-driven solutions.",
  url: "https://techfieldsolution.com",
  ogImage: "/images/og/og-default.jpg",

  // Contact Information
  contact: {
    email: "info@techfieldsolution.com",
    phone: "+91 6290218436",
    address: "Techno city, Garia, Kolkata 700152",
  },

  // Social Links
  social: {
    twitter: "https://x.com/techfieldsol",
    linkedin: "https://www.linkedin.com/company/techfieldsolution",
    github: "https://github.com/techfieldsolution",
    facebook: "https://www.facebook.com/profile.php?id=61581618428487",
    instagram: "https://www.instagram.com/techfieldsolution",
    youtube: "https://www.youtube.com/@ExploreTechwithTFS",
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
        { label: "Mobile Development", href: "/services/mobile-development" },
        { label: "AI & Machine Learning", href: "/services/ai-machine-learning" },
        { label: "Cloud Solutions", href: "/services/cloud-solutions" },
        { label: "UI/UX Design", href: "/services/ui-ux-design" },
        { label: "Cybersecurity", href: "/services/cybersecurity" },
        { label: "SEO & Digital Marketing", href: "/services/seo-digital-marketing" },
        { label: "Data Analytics", href: "/services/data-analytics" },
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
    { label: "Contact", href: "/contact" },
  ],

  // Footer Navigation
  footerNav: {
    services: [
      { label: "Web Development", href: "/services/web-development" },
      { label: "Mobile Development", href: "/services/mobile-development" },
      { label: "AI & Machine Learning", href: "/services/ai-machine-learning" },
      { label: "Cloud Solutions", href: "/services/cloud-solutions" },
      { label: "UI/UX Design", href: "/services/ui-ux-design" },
      { label: "Cybersecurity", href: "/services/cybersecurity" },
      { label: "SEO & Marketing", href: "/services/seo-digital-marketing" },
      { label: "Data Analytics", href: "/services/data-analytics" },
    ],
    company: [
      { label: "About Us", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
    legal: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms-and-conditions" },
      { label: "Login", href: "/login" },
    ],
  },
} as const;

export type SiteConfig = typeof siteConfig;
