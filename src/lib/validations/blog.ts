import { z } from "zod";

/**
 * Blog Post Validation Schemas
 */
export const createBlogPostSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required")
    .max(150, "Title cannot exceed 150 characters"),
  slug: z
    .string()
    .regex(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers, and hyphens")
    .optional(),
  excerpt: z
    .string()
    .min(1, "Excerpt is required")
    .max(300, "Excerpt cannot exceed 300 characters"),
  content: z.string().min(1, "Content is required"),
  coverImage: z.string().min(1, "Cover image is required"),
  author: z.string().optional(),
  category: z.string().min(1, "Category is required"),
  tags: z.array(z.string()).optional().default([]),
  readTime: z.number().optional().default(5),
  featured: z.boolean().optional().default(false),
  published: z.boolean().optional().default(false),
  publishedAt: z.coerce.date().optional().nullable(),
  seo: z
    .object({
      metaTitle: z.string().optional().default(""),
      metaDescription: z.string().optional().default(""),
      ogImage: z.string().optional().default(""),
    })
    .optional(),
});

export const updateBlogPostSchema = createBlogPostSchema.partial();

export type CreateBlogPostInput = z.infer<typeof createBlogPostSchema>;
export type UpdateBlogPostInput = z.infer<typeof updateBlogPostSchema>;
