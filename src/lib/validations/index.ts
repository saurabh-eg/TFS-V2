// Contact validations
export {
  contactFormSchema,
  newsletterSchema,
  type ContactFormInput,
  type NewsletterInput,
} from "./contact";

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

// Job validations
export {
  createJobSchema,
  updateJobSchema,
  jobApplicationSchema,
  type CreateJobInput,
  type UpdateJobInput,
  type JobApplicationInput,
} from "./job";

