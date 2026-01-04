import { z } from "zod";

/**
 * Project Validation Schemas
 */
export const createProjectSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required")
    .max(100, "Title cannot exceed 100 characters"),
  slug: z
    .string()
    .min(1, "Slug is required")
    .regex(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers, and hyphens"),
  client: z.string().optional().default(""),
  category: z.string().min(1, "Category is required"),
  shortDescription: z
    .string()
    .min(1, "Short description is required")
    .max(200, "Short description cannot exceed 200 characters"),
  description: z.string().min(1, "Description is required"),
  challenge: z.string().optional().default(""),
  solution: z.string().optional().default(""),
  results: z.string().optional().default(""),
  coverImage: z.string().min(1, "Cover image is required"),
  images: z.array(z.string()).optional().default([]),
  technologies: z.array(z.string()).optional().default([]),
  liveUrl: z.string().url().optional().or(z.literal("")),
  featured: z.boolean().optional().default(false),
  isActive: z.boolean().optional().default(true),
  seo: z
    .object({
      metaTitle: z.string().optional().default(""),
      metaDescription: z.string().optional().default(""),
      ogImage: z.string().optional().default(""),
    })
    .optional(),
});

export const updateProjectSchema = createProjectSchema.partial();

export type CreateProjectInput = z.infer<typeof createProjectSchema>;
export type UpdateProjectInput = z.infer<typeof updateProjectSchema>;
