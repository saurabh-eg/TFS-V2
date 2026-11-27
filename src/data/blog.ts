/**
 * Blog listing helpers shared by /blog and the homepage.
 * The posts themselves live in content/blog/<slug>.md (see src/lib/content/blog.ts).
 */

/** What a blog card needs. Built on the server from a post's front matter. */
export interface BlogCard {
    slug: string;
    title: string;
    excerpt: string;
    image: string;
    category: string;
    categoryLabel: string;
    author: string;
    authorImage: string;
    /** Display date, e.g. "Sep 15, 2026" */
    date: string;
    readTime: string;
    featured: boolean;
}

export const categories = [
    { value: "all", label: "All Posts" },
    { value: "technology", label: "Technology" },
    { value: "development", label: "Development" },
    { value: "design", label: "Design" },
    { value: "business", label: "Business" },
    { value: "ai", label: "AI & ML" },
];
