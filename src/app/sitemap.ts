import { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

// Static fallbacks in case DB fails during compilation
const FALLBACK_SERVICES = [
  "web-development",
  "mobile-development",
  "ai-machine-learning",
  "cloud-solutions",
  "ui-ux-design",
  "cybersecurity",
  "seo-digital-marketing",
  "data-analytics"
];

const FALLBACK_PROJECTS = [
  "ecommerce-platform",
  "healthcare-app",
  "ai-analytics",
  "fintech-solution",
  "restaurant-ordering",
  "real-estate-portal",
  "supply-chain-ai",
  "banking-app-redesign"
];

const FALLBACK_BLOGS = [
  "cloud-migration-guide",
  "ai-business-automation",
  "react-best-practices-2025",
  "ux-design-trends",
  "digital-transformation-strategy",
  "cybersecurity-best-practices",
  "mobile-app-development-guide",
  "machine-learning-applications",
  // SEO-optimised posts targeting high-value keywords
  "mobile-app-development-cost-india-2026",
  "how-to-choose-software-company-kolkata",
  "nextjs-vs-react-which-to-choose-2026",
  "custom-software-vs-off-the-shelf-india",
  "react-native-vs-flutter-2026",
  "how-to-add-ai-features-business-website-app",
  "why-small-business-kolkata-needs-website-2026",
  "aws-vs-azure-vs-google-cloud-india-2026",
  "complete-web-development-process-explained",
  "ui-ux-design-roi-india-business-revenue",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteConfig.url;

  // Base static marketing pages
  const staticPages = [
    { url: "", priority: 1, changeFrequency: "daily" as const },
    { url: "/services", priority: 0.9, changeFrequency: "weekly" as const },
    { url: "/contact", priority: 0.9, changeFrequency: "weekly" as const },
    { url: "/careers", priority: 0.9, changeFrequency: "weekly" as const },
    { url: "/blog", priority: 0.9, changeFrequency: "daily" as const },
    { url: "/projects", priority: 0.8, changeFrequency: "weekly" as const },
    { url: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/team", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/social", priority: 0.8, changeFrequency: "weekly" as const },
    { url: "/privacy-policy", priority: 0.2, changeFrequency: "yearly" as const },
    { url: "/terms-and-conditions", priority: 0.2, changeFrequency: "yearly" as const },
  ];

  let serviceSlugs = FALLBACK_SERVICES;
  let projectSlugs = FALLBACK_PROJECTS;
  let blogSlugs = FALLBACK_BLOGS;

  let serviceDates: Record<string, Date> = {};
  let projectDates: Record<string, Date> = {};
  let blogDates: Record<string, Date> = {};

  try {
    const { connectDB } = await import("@/lib/db/connect");
    const { Service, Project, BlogPost } = await import("@/lib/db/models");

    await connectDB();

    // 1. Fetch active Services
    const services = await Service.find({ isActive: true }).select("slug updatedAt").lean();
    if (services.length > 0) {
      serviceSlugs = services.map(s => s.slug);
      services.forEach(s => {
        serviceDates[s.slug] = s.updatedAt || new Date();
      });
    }

    // 2. Fetch active Projects
    const projects = await Project.find({ isActive: true }).select("slug updatedAt").lean();
    if (projects.length > 0) {
      projectSlugs = projects.map(p => p.slug);
      projects.forEach(p => {
        projectDates[p.slug] = p.updatedAt || new Date();
      });
    }

    // 3. Fetch published Blogs
    const blogs = await BlogPost.find({ published: true }).select("slug updatedAt").lean();
    if (blogs.length > 0) {
      blogSlugs = blogs.map(b => b.slug);
      blogs.forEach(b => {
        blogDates[b.slug] = b.updatedAt || new Date();
      });
    }
  } catch (error) {
    console.error("Sitemap dynamic database generation warning:", error);
  }

  // Format all page lists
  const serviceEntries = serviceSlugs.map(slug => ({
    url: `${baseUrl}/services/${slug}`,
    lastModified: serviceDates[slug] || new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8
  }));

  const projectEntries = projectSlugs.map(slug => ({
    url: `${baseUrl}/projects/${slug}`,
    lastModified: projectDates[slug] || new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8
  }));

  const blogEntries = blogSlugs.map(slug => ({
    url: `${baseUrl}/blog/${slug}`,
    lastModified: blogDates[slug] || new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8
  }));

  const SITE_LAST_UPDATED = new Date("2026-10-01");

  const staticEntries = staticPages.map(page => ({
    url: `${baseUrl}${page.url}`,
    lastModified: SITE_LAST_UPDATED,
    changeFrequency: page.changeFrequency,
    priority: page.priority
  }));

  return [...staticEntries, ...serviceEntries, ...projectEntries, ...blogEntries];
}
