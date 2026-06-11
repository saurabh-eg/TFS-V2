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
    .regex(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers, and hyphens")
    .optional(),
  shortDescription: z
    .string()
    .min(1, "Short description is required")
    .max(200, "Short description cannot exceed 200 characters"),
  description: z.string().min(1, "Description is required"),
  icon: z.string().optional().default(""),
  image: z.string().optional().default(""),
  features: z.array(z.string()).optional().default([]),
  benefits: z.array(z.string()).optional().default([]),
  faqs: z
    .array(
      z.object({
        question: z.string().min(1, "Question is required"),
        answer: z.string().min(1, "Answer is required"),
      })
    )
    .optional()
    .default([]),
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
