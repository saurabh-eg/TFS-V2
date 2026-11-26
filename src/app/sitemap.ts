import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { blogPosts } from "@/data/blog";

// Rebuild the sitemap hourly so new posts, projects and jobs appear without a deploy.
export const revalidate = 3600;

type Entry = MetadataRoute.Sitemap[number];

/** Date of the last content update to the static marketing pages. */
const STATIC_PAGES_UPDATED = new Date("2026-11-27");

/** Indexable top-level pages. Auth, admin and /social pages are noindex, so they are left out. */
const STATIC_PAGES: Array<{ path: string; priority: number; changeFrequency: Entry["changeFrequency"] }> = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" },
  { path: "/projects", priority: 0.8, changeFrequency: "monthly" },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.8, changeFrequency: "yearly" },
  { path: "/blog", priority: 0.8, changeFrequency: "weekly" },
  { path: "/careers", priority: 0.6, changeFrequency: "weekly" },
  { path: "/privacy-policy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/terms-and-conditions", priority: 0.2, changeFrequency: "yearly" },
];

/** Service pages built into src/app/services/[slug]/page.tsx; they render even without a DB entry. */
const CODE_SERVICE_SLUGS = [
  "web-development",
  "mobile-development",
  "ai-machine-learning",
  "cloud-solutions",
  "ui-ux-design",
  "cybersecurity",
  "seo-digital-marketing",
  "data-analytics",
];

function parseDate(value: string | Date | undefined | null): Date | undefined {
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url;

  // slug → last modified, merged from code and database
  const services = new Map<string, Date>(CODE_SERVICE_SLUGS.map((s) => [s, STATIC_PAGES_UPDATED]));
  const blogs = new Map<string, Date | undefined>(blogPosts.map((p) => [p.slug, parseDate(p.date)]));
  const projects = new Map<string, Date | undefined>();
  const jobs = new Map<string, Date | undefined>();

  try {
    const { connectDB } = await import("@/lib/db/connect");
    const { Service, Project, BlogPost, Job } = await import("@/lib/db/models");
    await connectDB();

    const [dbServices, dbProjects, dbBlogs, dbJobs] = await Promise.all([
      Service.find({ isActive: true }).select("slug updatedAt").lean(),
      Project.find({ isActive: true }).select("slug updatedAt").lean(),
      BlogPost.find({ published: true }).select("slug updatedAt").lean(),
      Job.find({ isActive: true }).select("slug updatedAt").lean(),
    ]);

    for (const s of dbServices) if (s.slug) services.set(s.slug, parseDate(s.updatedAt) ?? STATIC_PAGES_UPDATED);
    for (const p of dbProjects) if (p.slug) projects.set(p.slug, parseDate(p.updatedAt));
    for (const b of dbBlogs) if (b.slug) blogs.set(b.slug, parseDate(b.updatedAt) ?? blogs.get(b.slug));
    for (const j of dbJobs) if (j.slug) jobs.set(j.slug, parseDate(j.updatedAt));
  } catch (error) {
    // Without the DB, the sitemap still lists every page that is built into the code.
    console.error("[sitemap] Database unavailable; listing code-defined pages only:", error);
  }

  const toEntries = (
    prefix: string,
    items: Map<string, Date | undefined>,
    priority: number,
    changeFrequency: Entry["changeFrequency"]
  ): Entry[] =>
    [...items].map(([slug, lastModified]) => ({
      url: `${base}${prefix}/${slug}`,
      ...(lastModified ? { lastModified } : {}),
      changeFrequency,
      priority,
    }));

  return [
    ...STATIC_PAGES.map((page) => ({
      url: `${base}${page.path}`,
      lastModified: STATIC_PAGES_UPDATED,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
    })),
    ...toEntries("/services", services, 0.9, "monthly"),
    ...toEntries("/projects", projects, 0.7, "monthly"),
    ...toEntries("/blog", blogs, 0.6, "monthly"),
    ...toEntries("/careers", jobs, 0.4, "weekly"),
  ];
}
