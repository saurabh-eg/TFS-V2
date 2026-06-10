// ===========================================
// TechFieldSolution Type Definitions
// ===========================================

import type { ReactNode } from "react";
import type { Variants } from "framer-motion";

// ===========================================
// Common Types
// ===========================================

export interface BaseEntity {
  _id: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface SEOMetadata {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
  canonical?: string;
}

export interface Image {
  url: string;
  alt: string;
  width?: number;
  height?: number;
  blurDataUrl?: string;
}

// ===========================================
// Navigation Types
// ===========================================

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
  isExternal?: boolean;
  icon?: ReactNode;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

// ===========================================
// Service Types
// ===========================================

export interface Service extends BaseEntity {
  title: string;
  slug: string;
  description: string;
  shortDescription: string;
  icon: string;
  image: Image;
  features: ServiceFeature[];
  technologies: string[];
  order: number;
  isActive: boolean;
  seo: SEOMetadata;
}

export interface ServiceFeature {
  title: string;
  description: string;
  icon?: string;
}

export interface ServiceCard {
  _id: string;
  title: string;
  slug: string;
  shortDescription: string;
  icon: string;
  image: Image;
}

// ===========================================
// Project Types
// ===========================================

export interface Project extends BaseEntity {
  title: string;
  slug: string;
  description: string;
  shortDescription: string;
  client: string;
  category: ProjectCategory;
  thumbnail: Image;
  images: Image[];
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  duration: string;
  completedAt: Date;
  testimonial?: string;
  isFeatured: boolean;
  isActive: boolean;
  order: number;
  seo: SEOMetadata;
}

export type ProjectCategory =
  | "web-development"
  | "mobile-app"
  | "ui-ux-design"
  | "cloud-solutions"
  | "ai-ml"
  | "devops"
  | "other";

export interface ProjectCard {
  _id: string;
  title: string;
  slug: string;
  shortDescription: string;
  category: ProjectCategory;
  thumbnail: Image;
  technologies: string[];
  isFeatured: boolean;
}

// ===========================================
// Blog Types
// ===========================================

export interface BlogPost extends BaseEntity {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: Image;
  author: TeamMember | string;
  category: BlogCategory;
  tags: string[];
  readingTime: number;
  views: number;
  isFeatured: boolean;
  isPublished: boolean;
  publishedAt?: Date;
  seo: SEOMetadata;
}

export type BlogCategory =
  | "technology"
  | "development"
  | "design"
  | "business"
  | "tutorials"
  | "news"
  | "case-studies";

export interface BlogCard {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage: Image;
  author: {
    name: string;
    image: Image;
  };
  category: BlogCategory;
  readingTime: number;
  publishedAt: Date;
}

// ===========================================
// Team Types
// ===========================================

export interface TeamMember extends BaseEntity {
  name: string;
  slug: string;
  role: string;
  department: string;
  bio: string;
  shortBio: string;
  image: Image;
  email: string;
  phone?: string;
  social: SocialLinks;
  skills: string[];
  isFounder: boolean;
  isActive: boolean;
  order: number;
}

export interface SocialLinks {
  linkedin?: string;
  twitter?: string;
  github?: string;
  instagram?: string;
  facebook?: string;
  website?: string;
}

export interface TeamCard {
  _id: string;
  name: string;
  slug: string;
  role: string;
  image: Image;
  social: SocialLinks;
}

// ===========================================
// Testimonial Types
// ===========================================

export interface Testimonial extends BaseEntity {
  clientName: string;
  clientRole: string;
  company: string;
  companyLogo?: Image;
  clientImage?: Image;
  image?: string;
  videoUrl?: string;
  content: string;
  rating: number;
  projectId?: string;
  isFeatured: boolean;
  isActive: boolean;
  order: number;
}

// ===========================================
// Contact Types
// ===========================================

export interface ContactSubmission extends BaseEntity {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  subject: string;
  message: string;
  service?: string;
  budget?: string;
  source?: string;
  status: ContactStatus;
  notes?: string;
  respondedAt?: Date;
  respondedBy?: string;
}

export type ContactStatus = "new" | "in-progress" | "responded" | "closed" | "spam";

// ===========================================
// User/Auth Types
// ===========================================

export interface User extends BaseEntity {
  name: string;
  email: string;
  image?: string;
  role: UserRole;
  isActive: boolean;
  lastLogin?: Date;
}

export type UserRole = "admin" | "editor" | "author";

// ===========================================
// UI Component Props Types
// ===========================================

export interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "link";
  size?: "sm" | "md" | "lg" | "icon";
  isLoading?: boolean;
  isDisabled?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  className?: string;
}

export interface CardProps {
  children: ReactNode;
  variant?: "default" | "bordered" | "elevated" | "glass";
  padding?: "none" | "sm" | "md" | "lg";
  className?: string;
}

export interface SectionProps {
  children: ReactNode;
  id?: string;
  className?: string;
  background?: "default" | "secondary" | "gradient" | "pattern";
  containerSize?: "sm" | "md" | "lg" | "xl" | "full";
}

// ===========================================
// Animation Types
// ===========================================

export interface AnimationProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  once?: boolean;
  amount?: number;
}

export interface MotionVariants {
  hidden: object;
  visible: object;
}

export type AnimationDirection = "up" | "down" | "left" | "right";
export type AnimationEasing = "smooth" | "bounce" | "elastic" | "sharp";

// ===========================================
// API Response Types
// ===========================================

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// ===========================================
// Form Types
// ===========================================

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  subject: string;
  message: string;
  service?: string;
  budget?: string;
}

export interface NewsletterFormData {
  email: string;
  name?: string;
}

// ===========================================
// Page Props Types
// ===========================================

export interface PageProps<T = Record<string, string>> {
  params: Promise<T>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export interface LayoutProps {
  children: ReactNode;
  params: Promise<Record<string, string>>;
}

// ===========================================
// Utility Types
// ===========================================

export type WithClassName<T = unknown> = T & { className?: string };
export type WithChildren<T = unknown> = T & { children: ReactNode };

export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
export type Required<T, K extends keyof T> = T & { [P in K]-?: T[P] };
