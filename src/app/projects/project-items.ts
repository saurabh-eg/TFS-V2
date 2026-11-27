/**
 * Shared project-card data for /projects and the homepage. Cards are built on
 * the server from content/projects/*.md (see src/lib/content/cards.ts).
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
