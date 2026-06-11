import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Redirects for production URL parity
  async redirects() {
    return [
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
      // Service URL redirects
      {
        source: "/web-development-services",
        destination: "/services/web-development",
        permanent: true,
      },
      {
        source: "/mobile-app-development",
        destination: "/services/mobile-apps",
        permanent: true,
      },
      {
        source: "/ai-solutions",
        destination: "/services/ai-solutions",
        permanent: true,
      },
      {
        source: "/digital-marketing-services",
        destination: "/services/digital-marketing",
        permanent: true,
      },
      {
        source: "/seo-optimization",
        destination: "/services/seo",
        permanent: true,
      },
      {
        source: "/e-commerce-development",
        destination: "/services/ecommerce",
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
