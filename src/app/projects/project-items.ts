/**
 * Shared project-card data for /projects: used by the server page (which
 * reads the database) and by the client page (filters and fallback fetch).
 */

export const categories = [
  { value: "all", label: "All Projects" },
  { value: "web", label: "Web Development" },
  { value: "mobile", label: "Mobile Apps" },
  { value: "ai", label: "AI & ML" },
  { value: "cloud", label: "Cloud Solutions" },
  { value: "design", label: "UI/UX Design" },
];

export const categoryLabelByValue: Record<string, string> = Object.fromEntries(
  categories.map((category) => [category.value, category.label])
);

export interface ProjectCardItem {
  slug: string;
  title: string;
  category: string;
  categoryLabel: string;
  description: string;
  image: string;
  technologies: string[];
  client: string;
  year: string;
  featured: boolean;
  liveUrl: string;
}

/** Shape of a project as stored in MongoDB / returned by /api/projects. */
export interface DBProjectItem {
  slug: string;
  title: string;
  category: string;
  shortDescription?: string;
  description?: string;
  coverImage?: string;
  image?: string;
  technologies?: string[];
  client?: string;
  year?: string;
  createdAt?: string | Date;
  featured?: boolean;
  liveUrl?: string;
}

export function toProjectCardItem(project: DBProjectItem, index: number): ProjectCardItem {
  return {
    slug: project.slug,
    title: project.title,
    category: project.category,
    categoryLabel: categoryLabelByValue[project.category] || project.category,
    description: project.shortDescription || project.description || "",
    image: project.coverImage || project.image || `/images/projects/project-${(index % 4) + 1}.webp`,
    technologies: project.technologies || [],
    client: project.client || "",
    year: project.year || new Date(project.createdAt || Date.now()).getFullYear().toString(),
    featured: Boolean(project.featured),
    liveUrl: project.liveUrl || "",
  };
}
