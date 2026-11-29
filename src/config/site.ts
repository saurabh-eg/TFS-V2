/**
 * Site Configuration
 * Central configuration for site metadata and settings
 */

export const siteConfig = {
  name: "Tech Field Solution",
  shortName: "TFS",
  description:
    "Digital Technology & Software Services company enabling businesses to succeed in the digital age with scalable, performance-driven solutions.",
  url: "https://www.techfieldsolution.com",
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
    // Udyam registration certificate is the source of truth for the start date.
    foundedYear: 2025,
    foundingDate: "2025-11-13",
    clients: "10+",
    projects: "10+",
  },

  // Government registrations (shown in the footer and in the site schema)
  registrations: {
    udyam: "UDYAM-BR-01-0046574",
    udyamVerifyUrl: "https://udyamregistration.gov.in/Udyam_Verify.aspx",
  },

  // SEO Defaults
  seo: {
    titleTemplate: "%s | Tech Field Solution",
    defaultTitle: "Custom Software & App Development Company | Tech Field Solution",
    defaultDescription:
      "We build custom websites, mobile apps and AI solutions, and grow them with SEO and ads, for startups and businesses in the US, UK, Europe, the Gulf and India.",
    keywords: [
      "custom software development company",
      "global software development company",
      "international software development services",
      "web development services",
      "mobile app development company",
      "AI solutions for business",
      "cloud solutions provider",
      "digital transformation partner",
      "next.js development services",
      "react native app developers",
      "custom web application development",
      "worldwide technology partner"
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
        { label: "Mobile App Development", href: "/services/mobile-app-development" },
        { label: "UI/UX Design", href: "/services/ui-ux-design" },
        { label: "AI Development", href: "/services/ai-development" },
        { label: "Cloud & DevOps", href: "/services/cloud-devops" },
        { label: "SEO Services", href: "/services/seo" },
        { label: "Social Media Marketing", href: "/services/social-media-marketing" },
        { label: "Google & Meta Ads", href: "/services/google-meta-ads" },
        { label: "Domain, Hosting & Email", href: "/services/domain-hosting-email" },
        { label: "DLT Registration", href: "/services/dlt-registration" },
        { label: "Hire Developers", href: "/hire" },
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
      { label: "Mobile App Development", href: "/services/mobile-app-development" },
      { label: "UI/UX Design", href: "/services/ui-ux-design" },
      { label: "AI Development", href: "/services/ai-development" },
      { label: "Cloud & DevOps", href: "/services/cloud-devops" },
      { label: "SEO Services", href: "/services/seo" },
      { label: "Social Media Marketing", href: "/services/social-media-marketing" },
      { label: "Google & Meta Ads", href: "/services/google-meta-ads" },
      { label: "Domain, Hosting & Email", href: "/services/domain-hosting-email" },
      { label: "DLT Registration", href: "/services/dlt-registration" },
    ],
    company: [
      { label: "About Us", href: "/about" },
      { label: "Hire Developers", href: "/hire" },
      { label: "Software Company in Kolkata", href: "/software-company-kolkata" },
      { label: "Careers", href: "/careers" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
    legal: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms-and-conditions" },
    ],
  },
} as const;

export type SiteConfig = typeof siteConfig;
