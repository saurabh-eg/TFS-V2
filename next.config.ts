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
      // Portfolio to Projects redirect
      {
        source: "/portfolio",
        destination: "/projects",
        permanent: true,
      },
      {
        source: "/portfolio/:path*",
        destination: "/projects/:path*",
        permanent: true,
      },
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
      // Service URL redirects
      {
        source: "/web-development-services",
        destination: "/services/web-development",
        permanent: true,
      },
      {
        source: "/mobile-app-development",
        destination: "/services/mobile-development",
        permanent: true,
      },
      {
        source: "/ai-solutions",
        destination: "/services/ai-machine-learning",
        permanent: true,
      },
      {
        source: "/digital-marketing-services",
        destination: "/services/seo-digital-marketing",
        permanent: true,
      },
      {
        source: "/seo-optimization",
        destination: "/services/seo-digital-marketing",
        permanent: true,
      },
      {
        source: "/e-commerce-development",
        destination: "/services/web-development",
        permanent: true,
      },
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
