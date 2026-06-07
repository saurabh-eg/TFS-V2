import { z } from "zod";

export const createTeamSchema = z.object({
  name: z.string().min(1, "Name is required").max(100, "Name cannot exceed 100 characters"),
  slug: z.string().regex(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers, and hyphens").optional(),
  position: z.string().optional().default(""),
  bio: z.string().optional().default(""),
  image: z.string().optional().default(""),
  email: z.string().email("Please enter a valid email").optional().or(z.literal("")),
  phone: z.string().optional().default(""),
  social: z.object({
    twitter: z.string().optional().default(""),
    linkedin: z.string().optional().default(""),
    github: z.string().optional().default(""),
    portfolio: z.string().optional().default(""),
  }).optional().default({ twitter: "", linkedin: "", github: "", portfolio: "" }),
  order: z.number().optional().default(0),
  isActive: z.boolean().optional().default(true),
  seo: z.object({
    metaTitle: z.string().optional().default(""),
    metaDescription: z.string().optional().default(""),
    ogImage: z.string().optional().default(""),
  }).optional().default({ metaTitle: "", metaDescription: "", ogImage: "" }),
});

export const updateTeamSchema = createTeamSchema.partial();

export type CreateTeamInput = z.infer<typeof createTeamSchema>;
export type UpdateTeamInput = z.infer<typeof updateTeamSchema>;
