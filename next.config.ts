import type { NextConfig } from "next";

// Security headers for every route. The CSP is deliberately limited to directives
// that cannot break scripts or styles (framing, base URL, form targets, plugins);
// a script-src policy can be added later once GA and other sources are listed.
const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'self'; base-uri 'self'; form-action 'self'; object-src 'none'; upgrade-insecure-requests",
  },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Routes that read content/** with fs at request time (ISR) need the files bundled.
  outputFileTracingIncludes: {
    "/sitemap.xml": ["./content/**/*"],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // Redirects for production URL parity
  async redirects() {
    return [
      // Placeholder signup page removed (admin accounts are invite-only)
      { source: "/signup", destination: "/", permanent: true },
      // Old portfolio section: its item URLs (demo pages, database ids) no longer exist
      { source: "/portfolio", destination: "/projects", permanent: true },
      { source: "/portfolio/:path*", destination: "/projects", permanent: true },
      // Template placeholder projects removed on 2026-11-27 (replaced by real case studies)
      ...[
        "ecommerce-platform",
        "healthcare-app",
        "ai-analytics",
        "fintech-solution",
        "restaurant-ordering",
        "real-estate-portal",
        "supply-chain-ai",
        "banking-app-redesign",
        "testing-project",
      ].map((slug) => ({ source: `/projects/${slug}`, destination: "/projects", permanent: true })),
      // Service pages renamed or removed on 2026-11-27 (see src/content/services.ts)
      { source: "/services/mobile-development", destination: "/services/mobile-app-development", permanent: true },
      { source: "/services/ai-machine-learning", destination: "/services/ai-development", permanent: true },
      { source: "/services/cloud-solutions", destination: "/services/cloud-devops", permanent: true },
      { source: "/services/seo-digital-marketing", destination: "/services/seo", permanent: true },
      { source: "/services/cybersecurity", destination: "/services", permanent: true },
      { source: "/services/data-analytics", destination: "/services", permanent: true },
      // Service URLs from earlier versions of the site
      { source: "/services/mobile-app", destination: "/services/mobile-app-development", permanent: true },
      { source: "/services/mobile-apps", destination: "/services/mobile-app-development", permanent: true },
      { source: "/services/ai-solutions", destination: "/services/ai-development", permanent: true },
      { source: "/services/cloud-services", destination: "/services/cloud-devops", permanent: true },
      { source: "/services/multi-vendor", destination: "/services/web-development", permanent: true },
      { source: "/web-development-services", destination: "/services/web-development", permanent: true },
      { source: "/mobile-app-development", destination: "/services/mobile-app-development", permanent: true },
      { source: "/ai-solutions", destination: "/services/ai-development", permanent: true },
      { source: "/digital-marketing-services", destination: "/services/seo", permanent: true },
      { source: "/seo-optimization", destination: "/services/seo", permanent: true },
      { source: "/e-commerce-development", destination: "/services/web-development", permanent: true },
      // Other old pages still seen in Search Console
      { source: "/cost-estimator", destination: "/contact", permanent: true },
      { source: "/content-optimizer", destination: "/services/seo", permanent: true },
      { source: "/brand/:path*", destination: "/about", permanent: true },
      { source: "/careers/test", destination: "/careers", permanent: true },
      // The per-platform /social/* pages showed made-up follower counts; /social now links the real profiles.
      { source: "/social/:path+", destination: "/social", permanent: true },
      { source: "/profile", destination: "/", permanent: true },
      // Old blog posts, to the closest current post or service
      { source: "/blog/seo-2025-strategies-that-actually-work", destination: "/services/seo", permanent: true },
      { source: "/blog/choose-right-technology-stack-business-2025", destination: "/blog/nextjs-vs-react-which-to-choose-2026", permanent: true },
      { source: "/blog/ultimate-guide-building-modern-web-applications-2025", destination: "/blog/complete-web-development-process-explained", permanent: true },
      { source: "/blog/mobile-app-trends", destination: "/blog/mobile-app-development-trends-2026", permanent: true },
      { source: "/blog/cybersecurity-fundamentals", destination: "/blog/cybersecurity-best-practices", permanent: true },
      { source: "/blog/devops-beginners-guide", destination: "/services/cloud-devops", permanent: true },
      { source: "/blog/ui-ux-design-principles", destination: "/blog/ux-design-trends", permanent: true },
      { source: "/blog/nodejs-performance", destination: "/blog/best-practices-for-api-design", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.semesterexam.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "semesterexam.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
