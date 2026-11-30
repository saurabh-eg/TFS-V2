// Server-only: reads files from disk (fs). Do not import from client components.
import fs from "fs";
import path from "path";
import matter from "gray-matter";

/**
 * Case studies live in content/projects/<slug>.md (all fields in front matter).
 * Read at build time; add or edit a file and deploy to publish.
 */

export interface ProjectResult {
  metric: string;
  label: string;
}

export interface ProjectTestimonial {
  quote: string;
  author: string;
  role: string;
}

export interface ProjectFAQ {
  question: string;
  answer: string;
}

export interface Project {
  slug: string;
  title: string;
  client: string;
  category: string;
  /** e.g. "Healthcare", "Travel & Tourism" — shown on cards and used for the /projects filters */
  industry: string;
  order: number;
  featured: boolean;
  year: string;
  duration: string;
  liveUrl: string;
  coverImage: string;
  shortDescription: string;
  overview: string;
  challenge: string;
  solution: string;
  outcome: string;
  results: ProjectResult[];
  technologies: string[];
  features: string[];
  gallery: string[];
  testimonial: ProjectTestimonial | null;
  seoTitle: string;
  seoDescription: string;
  faqs: ProjectFAQ[];
  /** Slugs of blog posts written about this project. */
  posts: string[];
}

const PROJECTS_DIR = path.join(process.cwd(), "content", "projects");

const str = (v: unknown) => (v === undefined || v === null ? "" : String(v));
const strList = (v: unknown) => (Array.isArray(v) ? v.map(String).filter(Boolean) : []);

function readProject(file: string): Project {
  const slug = file.replace(/\.md$/, "");
  const { data } = matter(fs.readFileSync(path.join(PROJECTS_DIR, file), "utf8"));
  const t = data.testimonial;
  return {
    slug,
    title: str(data.title) || slug,
    client: str(data.client),
    category: str(data.category) || "web",
    industry: str(data.industry),
    order: Number(data.order ?? 999),
    featured: Boolean(data.featured),
    year: str(data.year),
    duration: str(data.duration),
    liveUrl: str(data.liveUrl),
    coverImage: str(data.coverImage) || "/images/projects/project-1.webp",
    shortDescription: str(data.shortDescription),
    overview: str(data.overview),
    challenge: str(data.challenge),
    solution: str(data.solution),
    outcome: str(data.outcome),
    results: Array.isArray(data.results)
      ? data.results.map((r: { metric?: unknown; label?: unknown }) => ({ metric: str(r.metric), label: str(r.label) }))
      : [],
    technologies: strList(data.technologies),
    features: strList(data.features),
    gallery: strList(data.gallery),
    testimonial: t && t.quote ? { quote: str(t.quote), author: str(t.author), role: str(t.role) } : null,
    seoTitle: str(data.seoTitle),
    seoDescription: str(data.seoDescription),
    posts: Array.isArray(data.posts) ? data.posts.map(String) : [],
    faqs: Array.isArray(data.faqs)
      ? data.faqs
          .map((f: { question?: unknown; answer?: unknown }) => ({ question: str(f.question), answer: str(f.answer) }))
          .filter((f: ProjectFAQ) => f.question && f.answer)
      : [],
  };
}

let cache: Project[] | null = null;

/** All projects, in `order`. */
export function getAllProjects(): Project[] {
  if (!cache) {
    cache = fs
      .readdirSync(PROJECTS_DIR)
      .filter((f) => f.endsWith(".md"))
      .map(readProject)
      .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
  }
  return cache;
}

export function getProject(slug: string): Project | undefined {
  return getAllProjects().find((p) => p.slug === slug);
}
