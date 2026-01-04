import { z } from "zod";

/**
 * Service Validation Schemas
 */
export const createServiceSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required")
    .max(100, "Title cannot exceed 100 characters"),
  slug: z
    .string()
    .min(1, "Slug is required")
    .regex(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers, and hyphens"),
  shortDescription: z
    .string()
    .min(1, "Short description is required")
    .max(200, "Short description cannot exceed 200 characters"),
  description: z.string().min(1, "Description is required"),
  icon: z.string().optional().default(""),
  image: z.string().optional().default(""),
  features: z.array(z.string()).optional().default([]),
  benefits: z.array(z.string()).optional().default([]),
  order: z.number().optional().default(0),
  isActive: z.boolean().optional().default(true),
  seo: z
    .object({
      metaTitle: z.string().optional().default(""),
      metaDescription: z.string().optional().default(""),
      ogImage: z.string().optional().default(""),
    })
    .optional(),
});

export const updateServiceSchema = createServiceSchema.partial();

export type CreateServiceInput = z.infer<typeof createServiceSchema>;
export type UpdateServiceInput = z.infer<typeof updateServiceSchema>;
