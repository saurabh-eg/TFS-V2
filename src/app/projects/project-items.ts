/**
 * Shared project-card data for /projects and the homepage. Cards are built on
 * the server from content/projects/*.md (see src/lib/content/cards.ts).
 */

/** What we built (the `category` field in content/projects/*.md). */
export const categoryLabelByValue: Record<string, string> = {
  web: "Web Platform",
  mobile: "Mobile App",
  ai: "AI Solution",
  cloud: "Cloud & DevOps",
  design: "UI/UX Design",
};

export interface ProjectFilter {
  value: string;
  label: string;
  count: number;
}

/**
 * Filters for /projects, built from the projects themselves so no filter is
 * ever empty: one per industry, plus "Mobile Apps" when there is one.
 */
export function buildProjectFilters(items: ProjectCardItem[]): ProjectFilter[] {
  const industries = new Map<string, number>();
  for (const item of items) {
    if (item.industry) industries.set(item.industry, (industries.get(item.industry) || 0) + 1);
  }
  const filters: ProjectFilter[] = [{ value: "all", label: "All Projects", count: items.length }];
  for (const [industry, count] of [...industries].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))) {
    filters.push({ value: `industry:${industry}`, label: industry, count });
  }
  const mobile = items.filter((item) => item.category === "mobile").length;
  if (mobile) filters.push({ value: "type:mobile", label: "Mobile Apps", count: mobile });
  return filters;
}

export function matchesProjectFilter(item: ProjectCardItem, filter: string): boolean {
  if (filter === "all") return true;
  if (filter.startsWith("industry:")) return item.industry === filter.slice("industry:".length);
  if (filter.startsWith("type:")) return item.category === filter.slice("type:".length);
  return true;
}

export interface ProjectCardItem {
  slug: string;
  title: string;
  category: string;
  categoryLabel: string;
  industry: string;
  description: string;
  image: string;
  technologies: string[];
  client: string;
  year: string;
  featured: boolean;
  liveUrl: string;
}
