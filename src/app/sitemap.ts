import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { services } from "@/content/services";
import { hirePages } from "@/content/hire";
import { getAllPosts } from "@/lib/content/blog";
import { getAllProjects } from "@/lib/content/projects";

// Rebuilt hourly so job openings (the one thing still managed in the admin) appear without a deploy.
// content/** is bundled for this route via outputFileTracingIncludes in next.config.ts.
export const revalidate = 3600;

type Entry = MetadataRoute.Sitemap[number];

/** Date of the last content update to the static marketing pages. */
const STATIC_PAGES_UPDATED = new Date("2026-11-29");

/** Indexable top-level pages. Auth and admin pages are noindex, so they are left out. */
const STATIC_PAGES: Array<{ path: string; priority: number; changeFrequency: Entry["changeFrequency"] }> = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" },
  { path: "/hire", priority: 0.8, changeFrequency: "monthly" },
  { path: "/software-company-kolkata", priority: 0.9, changeFrequency: "monthly" },
  { path: "/projects", priority: 0.8, changeFrequency: "monthly" },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.8, changeFrequency: "yearly" },
  { path: "/blog", priority: 0.8, changeFrequency: "weekly" },
  { path: "/careers", priority: 0.6, changeFrequency: "weekly" },
  { path: "/privacy-policy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/terms-and-conditions", priority: 0.2, changeFrequency: "yearly" },
];

function parseDate(value: string | Date | undefined | null): Date | undefined {
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

async function getJobEntries(base: string): Promise<Entry[]> {
  try {
    const { connectDB } = await import("@/lib/db/connect");
    const { Job } = await import("@/lib/db/models");
    await connectDB();
    const jobs = await Job.find({ isActive: true }).select("slug updatedAt").lean();
    return jobs
      .filter((j) => j.slug)
      .map((j) => ({
        url: `${base}/careers/${j.slug}`,
        ...(parseDate(j.updatedAt) ? { lastModified: parseDate(j.updatedAt) } : {}),
        changeFrequency: "weekly" as const,
        priority: 0.4,
      }));
  } catch (error) {
    console.error("[sitemap] Database unavailable; job pages left out this time:", error);
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url;

  return [
    ...STATIC_PAGES.map((page) => ({
      url: `${base}${page.path}`,
      lastModified: STATIC_PAGES_UPDATED,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
    })),
    ...services.map((s) => ({
      url: `${base}/services/${s.slug}`,
      lastModified: STATIC_PAGES_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...hirePages.map((h) => ({
      url: `${base}/hire/${h.slug}`,
      lastModified: STATIC_PAGES_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...getAllProjects().map((p) => ({
      url: `${base}/projects/${p.slug}`,
      lastModified: STATIC_PAGES_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...getAllPosts().map((p) => ({
      url: `${base}/blog/${p.slug}`,
      ...(parseDate(p.date) ? { lastModified: parseDate(p.date) } : {}),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...(await getJobEntries(base)),
  ];
}
