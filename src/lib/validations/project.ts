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
    .regex(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers, and hyphens")
    .optional(),
  client: z.string().optional().default(""),
  category: z.string().min(1, "Category is required"),
  year: z.string().optional().default(""),
  duration: z.string().optional().default(""),
  overview: z.string().optional().default(""),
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
  details: z
    .object({
      features: z.array(z.string()).optional().default([]),
      testimonial: z
        .object({
          quote: z.string().optional().default(""),
          author: z.string().optional().default(""),
          role: z.string().optional().default(""),
        })
        .optional()
        .default({ quote: "", author: "", role: "" }),
      gallery: z.array(z.string()).optional().default([]),
      resultsMetrics: z.array(z.object({
        metric: z.string(),
        label: z.string(),
      })).optional().default([]),
    })
    .optional()
    .default({ features: [], testimonial: { quote: "", author: "", role: "" }, gallery: [], resultsMetrics: [] }),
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
