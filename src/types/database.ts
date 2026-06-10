// ===========================================
// Database Document Types (Mongoose)
// ===========================================

import type { Document, Types } from "mongoose";

// ===========================================
// Base Document Interface
// ===========================================

export interface BaseDocument extends Document {
  _id: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

// ===========================================
// Image Subdocument
// ===========================================

export interface ImageDocument {
  url: string;
  alt: string;
  width?: number;
  height?: number;
  blurDataUrl?: string;
}

// ===========================================
// SEO Subdocument
// ===========================================

export interface SEODocument {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
  canonical?: string;
}

// ===========================================
// Social Links Subdocument
// ===========================================

export interface SocialLinksDocument {
  linkedin?: string;
  twitter?: string;
  github?: string;
  instagram?: string;
  facebook?: string;
  website?: string;
}

// ===========================================
// Service Document
// ===========================================

export interface ServiceDocument extends BaseDocument {
  title: string;
  slug: string;
  description: string;
  shortDescription: string;
  icon: string;
  image: ImageDocument;
  features: {
    title: string;
    description: string;
    icon?: string;
  }[];
  technologies: string[];
  order: number;
  isActive: boolean;
  seo: SEODocument;
}

// ===========================================
// Project Document
// ===========================================

export interface ProjectDocument extends BaseDocument {
  title: string;
  slug: string;
  description: string;
  shortDescription: string;
  client: string;
  category:
    | "web-development"
    | "mobile-app"
    | "ui-ux-design"
    | "cloud-solutions"
    | "ai-ml"
    | "devops"
    | "other";
  thumbnail: ImageDocument;
  images: ImageDocument[];
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  duration: string;
  completedAt: Date;
  testimonial?: string;
  isFeatured: boolean;
  isActive: boolean;
  order: number;
  seo: SEODocument;
}

// ===========================================
// Blog Post Document
// ===========================================

export interface BlogPostDocument extends BaseDocument {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: ImageDocument;
  author: Types.ObjectId | TeamMemberDocument;
  category:
    | "technology"
    | "development"
    | "design"
    | "business"
    | "tutorials"
    | "news"
    | "case-studies";
  tags: string[];
  readingTime: number;
  views: number;
  isFeatured: boolean;
  isPublished: boolean;
  publishedAt?: Date;
  seo: SEODocument;
}

// ===========================================
// Team Member Document
// ===========================================

export interface TeamMemberDocument extends BaseDocument {
  name: string;
  slug: string;
  role: string;
  department: string;
  bio: string;
  shortBio: string;
  image: ImageDocument;
  email: string;
  phone?: string;
  social: SocialLinksDocument;
  skills: string[];
  isFounder: boolean;
  isActive: boolean;
  order: number;
}

// ===========================================
// Testimonial Document
// ===========================================

export interface TestimonialDocument extends BaseDocument {
  clientName: string;
  clientRole: string;
  company: string;
  companyLogo?: ImageDocument;
  clientImage?: ImageDocument;
  image?: string;
  videoUrl?: string;
  content: string;
  rating: number;
  projectId?: Types.ObjectId;
  isFeatured: boolean;
  isActive: boolean;
  order: number;
}

// ===========================================
// Contact Submission Document
// ===========================================

export interface ContactDocument extends BaseDocument {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  subject: string;
  message: string;
  service?: string;
  budget?: string;
  source?: string;
  status: "new" | "in-progress" | "responded" | "closed" | "spam";
  notes?: string;
  respondedAt?: Date;
  respondedBy?: Types.ObjectId;
}

// ===========================================
// User Document
// ===========================================

export interface UserDocument extends BaseDocument {
  name: string;
  email: string;
  password?: string;
  image?: string;
  role: "admin" | "editor" | "author";
  isActive: boolean;
  lastLogin?: Date;
  emailVerified?: Date;
  accounts?: {
    provider: string;
    providerAccountId: string;
  }[];
}

// ===========================================
// Newsletter Subscriber Document
// ===========================================

export interface NewsletterDocument extends BaseDocument {
  email: string;
  name?: string;
  isSubscribed: boolean;
  subscribedAt: Date;
  unsubscribedAt?: Date;
  source?: string;
}

// ===========================================
// Media Document (for Cloudinary assets)
// ===========================================

export interface MediaDocument extends BaseDocument {
  publicId: string;
  url: string;
  secureUrl: string;
  resourceType: "image" | "video" | "raw";
  format: string;
  width?: number;
  height?: number;
  bytes: number;
  folder?: string;
  tags: string[];
  alt?: string;
  caption?: string;
  uploadedBy: Types.ObjectId;
}

// ===========================================
// Settings Document
// ===========================================

export interface SettingsDocument extends BaseDocument {
  key: string;
  value: unknown;
  description?: string;
  group: "general" | "seo" | "contact" | "social" | "integrations";
  isPublic: boolean;
}

// ===========================================
// Query Helper Types
// ===========================================

export interface PaginationOptions {
  page?: number;
  limit?: number;
  sort?: string;
  order?: "asc" | "desc";
}

export interface FilterOptions {
  search?: string;
  category?: string;
  tags?: string[];
  isActive?: boolean;
  isFeatured?: boolean;
  startDate?: Date;
  endDate?: Date;
}

export interface QueryResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
