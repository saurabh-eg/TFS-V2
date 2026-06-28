// Service validations
export {
  createServiceSchema,
  updateServiceSchema,
  type CreateServiceInput,
  type UpdateServiceInput,
} from "./service";

// Project validations
export {
  createProjectSchema,
  updateProjectSchema,
  type CreateProjectInput,
  type UpdateProjectInput,
} from "./project";

// Blog validations
export {
  createBlogPostSchema,
  updateBlogPostSchema,
  type CreateBlogPostInput,
  type UpdateBlogPostInput,
} from "./blog";

// Contact validations
export {
  contactFormSchema,
  newsletterSchema,
  type ContactFormInput,
  type NewsletterInput,
} from "./contact";

// Team validations
export {
  createTeamSchema,
  updateTeamSchema,
  type CreateTeamInput,
  type UpdateTeamInput,
} from "./team";

// Testimonial validations
export {
  createTestimonialSchema,
  updateTestimonialSchema,
  type CreateTestimonialInput,
  type UpdateTestimonialInput,
} from "./testimonial";

// Auth validations
export {
  registerSchema,
  loginSchema,
  refreshSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  changePasswordSchema,
  type RegisterInput,
  type LoginInput,
  type RefreshInput,
  type ForgotPasswordInput,
  type ResetPasswordInput,
  type ChangePasswordInput,
} from "./user";

// FAQ validations
export {
  createFAQSchema,
  updateFAQSchema,
  type CreateFAQInput,
  type UpdateFAQInput,
} from "./faq";

// Job validations
export {
  createJobSchema,
  updateJobSchema,
  jobApplicationSchema,
  type CreateJobInput,
  type UpdateJobInput,
  type JobApplicationInput,
} from "./job";

