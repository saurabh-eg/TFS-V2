import mongoose, { Schema, Document, Model } from "mongoose";

/**
 * Project Interface
 */
export interface IProject extends Document<any> {
  _id: mongoose.Types.ObjectId | string;
  title: string;
  slug: string;
  client: string;
  category: string;
  year: string;
  duration: string;
  overview: string;
  shortDescription: string;
  description: string;
  challenge: string;
  solution: string;
  results: string;
  coverImage: string;
  images: string[];
  technologies: string[];
  liveUrl: string;
  featured: boolean;
  isActive: boolean;
  details: {
    features: string[];
    testimonial: {
      quote: string;
      author: string;
      role: string;
    };
    gallery: string[];
    resultsMetrics: Array<{ metric: string; label: string }>;
  };
  seo: {
    metaTitle: string;
    metaDescription: string;
    ogImage: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Project Schema
 */
const ProjectSchema = new Schema<IProject>(
  {
    _id: {
      type: Schema.Types.Mixed,
    },
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: [100, "Title cannot exceed 100 characters"],
    },
    slug: {
      type: String,
      required: [true, "Slug is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    client: {
      type: String,
      default: "",
    },
    category: {
      type: String,
      required: [true, "Category is required"],
    },
    year: {
      type: String,
      default: "",
    },
    duration: {
      type: String,
      default: "",
    },
    overview: {
      type: String,
      default: "",
    },
    shortDescription: {
      type: String,
      required: [true, "Short description is required"],
      maxlength: [200, "Short description cannot exceed 200 characters"],
    },
    description: {
      type: String,
      required: [true, "Description is required"],
    },
    challenge: {
      type: String,
      default: "",
    },
    solution: {
      type: String,
      default: "",
    },
    results: {
      type: String,
      default: "",
    },
    coverImage: {
      type: String,
      required: [true, "Cover image is required"],
    },
    images: {
      type: [String],
      default: [],
    },
    technologies: {
      type: [String],
      default: [],
    },
    liveUrl: {
      type: String,
      default: "",
    },
    featured: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    details: {
      features: { type: [String], default: [] },
      testimonial: {
        quote: { type: String, default: "" },
        author: { type: String, default: "" },
        role: { type: String, default: "" },
      },
      gallery: { type: [String], default: [] },
      resultsMetrics: {
        type: [{ 
          metric: { type: String }, 
          label: { type: String },
          _id: false,
        }],
        default: [],
      },
    },
    seo: {
      metaTitle: { type: String, default: "" },
      metaDescription: { type: String, default: "" },
      ogImage: { type: String, default: "" },
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
ProjectSchema.index({ isActive: 1, featured: -1, createdAt: -1 });
ProjectSchema.index({ category: 1, isActive: 1 });

// Delete cached model to ensure schema changes take effect (Next.js hot reload fix)
if (mongoose.models.Project) {
  delete mongoose.models.Project;
}

export const Project: Model<IProject> =
  mongoose.model<IProject>("Project", ProjectSchema);

export default Project;
