// Server-only helpers that turn content files into the small card objects sent to the browser.
import type { BlogCard } from "@/data/blog";
import { getAllPosts } from "./blog";
import { getAllProjects } from "./projects";
import { categoryLabelByValue, type ProjectCardItem } from "@/app/projects/project-items";

export function getBlogCards(): BlogCard[] {
  return getAllPosts().map((p) => ({
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    image: p.image,
    category: p.category,
    categoryLabel: p.categoryLabel,
    author: p.author,
    authorImage: p.authorImage,
    date: p.dateLabel,
    readTime: p.readTime,
    featured: p.featured,
  }));
}

export function getProjectCards(): ProjectCardItem[] {
  return getAllProjects().map((p) => ({
    slug: p.slug,
    title: p.title,
    category: p.category,
    categoryLabel: categoryLabelByValue[p.category] || p.category,
    industry: p.industry,
    description: p.shortDescription,
    image: p.coverImage,
    technologies: p.technologies,
    client: p.client,
    year: p.year,
    featured: p.featured,
    liveUrl: p.liveUrl,
  }));
}
