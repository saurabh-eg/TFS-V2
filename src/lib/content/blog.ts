// Server-only: reads files from disk (fs). Do not import from client components.
import fs from "fs";
import path from "path";
import matter from "gray-matter";

/**
 * Blog posts live in content/blog/<slug>.md (front matter + Markdown body).
 * Read at build time; add or edit a file and deploy to publish.
 */

export interface BlogPostMeta {
  slug: string;
  title: string;
  excerpt: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
  /** Display date, e.g. "Sep 15, 2026" */
  dateLabel: string;
  category: string;
  categoryLabel: string;
  image: string;
  author: string;
  authorRole: string;
  authorImage: string;
  authorBio: string;
  readTime: string;
  tags: string[];
  featured: boolean;
  seoTitle: string;
  seoDescription: string;
  updated: string;
}

export interface BlogPost extends BlogPostMeta {
  /** Markdown */
  content: string;
}

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

function toDateLabel(iso: string) {
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? iso
    : d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
}

function readPost(file: string): BlogPost {
  const slug = file.replace(/\.md$/, "");
  const { data, content } = matter(fs.readFileSync(path.join(BLOG_DIR, file), "utf8"));
  const isoDay = (v: unknown) => (v instanceof Date ? v.toISOString().slice(0, 10) : String(v ?? ""));
  const date = isoDay(data.date);
  return {
    slug,
    title: String(data.title ?? slug),
    excerpt: String(data.excerpt ?? ""),
    date,
    dateLabel: toDateLabel(date),
    category: String(data.category ?? "technology"),
    categoryLabel: String(data.categoryLabel ?? data.category ?? "Technology"),
    image: String(data.image ?? "/images/hero/hero-bg-1.webp"),
    author: String(data.author ?? "Tech Field Solution"),
    authorRole: String(data.authorRole ?? ""),
    authorImage: String(data.authorImage ?? "/images/team/team-1.webp"),
    authorBio: String(data.authorBio ?? ""),
    readTime: String(data.readTime ?? ""),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    featured: Boolean(data.featured),
    seoTitle: String(data.seoTitle ?? ""),
    seoDescription: String(data.seoDescription ?? ""),
    updated: data.updated ? isoDay(data.updated) : "",
    content: content.trim(),
  };
}

let cache: BlogPost[] | null = null;

/** All posts, newest first. */
export function getAllPosts(): BlogPost[] {
  if (!cache) {
    cache = fs
      .readdirSync(BLOG_DIR)
      .filter((f) => f.endsWith(".md"))
      .map(readPost)
      .sort((a, b) => b.date.localeCompare(a.date));
  }
  return cache;
}

/** Post metadata only (no body), for cards and listings sent to the browser. */
export function getAllPostMeta(): BlogPostMeta[] {
  return getAllPosts().map(({ content: _content, ...meta }) => meta);
}

export function getPost(slug: string): BlogPost | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}
