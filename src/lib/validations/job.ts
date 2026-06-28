import { z } from "zod";

/**
 * Job Creation Validation Schema
 */
export const createJobSchema = z.object({
  title: z
    .string()
    .min(2, "Title must be at least 2 characters")
    .max(100, "Title cannot exceed 100 characters"),
  slug: z.string().optional(),
  type: z.string().min(1, "Job type is required"),
  location: z.string().min(1, "Location is required"),
  department: z.string().min(1, "Department is required"),
  experience: z.string().min(1, "Experience is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  responsibilities: z.array(z.string()).min(1, "At least one responsibility is required"),
  requirements: z.array(z.string()).min(1, "At least one requirement is required"),
  benefits: z.array(z.string()).min(1, "At least one benefit is required"),
  isActive: z.boolean().default(true).optional(),
});

/**
 * Job Update Validation Schema
 */
export const updateJobSchema = createJobSchema.partial();

/**
 * Job Application Validation Schema (excludes the file upload, which is handled separately)
 */
export const jobApplicationSchema = z.object({
  jobId: z.string().min(12, "Invalid job ID format"),
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name cannot exceed 100 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .optional()
    .refine(
      (val) => !val || /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]*$/.test(val),
      "Please enter a valid phone number"
    ),
  linkedin: z
    .string()
    .optional()
    .refine(
      (val) => !val || /^(https?:\/\/)?(www\.)?linkedin\.com\/.*$|^(https?:\/\/)?(www\.)?github\.com\/.*$|^(https?:\/\/)?.*/.test(val),
      "Please enter a valid URL"
    ),
  coverLetter: z.string().max(3000, "Cover letter cannot exceed 3000 characters").optional(),
});

export type CreateJobInput = z.infer<typeof createJobSchema>;
export type UpdateJobInput = z.infer<typeof updateJobSchema>;
export type JobApplicationInput = z.infer<typeof jobApplicationSchema>;
