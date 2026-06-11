import { z } from "zod";

export const createFAQSchema = z.object({
  question: z.string().min(1, "Question is required").max(300, "Question cannot exceed 300 characters"),
  answer: z.string().min(1, "Answer is required").max(1000, "Answer cannot exceed 1000 characters"),
  isActive: z.boolean().optional().default(true),
  order: z.number().optional().default(0),
});

export const updateFAQSchema = createFAQSchema.partial();

export type CreateFAQInput = z.infer<typeof createFAQSchema>;
export type UpdateFAQInput = z.infer<typeof updateFAQSchema>;
