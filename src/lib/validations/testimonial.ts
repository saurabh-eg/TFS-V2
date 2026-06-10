import { z } from "zod";

export const createTestimonialSchema = z.object({
  clientName: z.string().min(1, "Client name is required").max(100, "Client name cannot exceed 100 characters"),
  clientRole: z.string().optional().default(""),
  company: z.string().optional().default(""),
  image: z.string().optional().default(""),
  videoUrl: z.string().optional().default(""),
  content: z.string().min(1, "Content is required").max(500, "Content cannot exceed 500 characters"),
  rating: z.number().min(1).max(5).optional().default(5),
  featured: z.boolean().optional().default(false),
  isActive: z.boolean().optional().default(true),
  order: z.number().optional().default(0),
});

export const updateTestimonialSchema = createTestimonialSchema.partial();

export type CreateTestimonialInput = z.infer<typeof createTestimonialSchema>;
export type UpdateTestimonialInput = z.infer<typeof updateTestimonialSchema>;
