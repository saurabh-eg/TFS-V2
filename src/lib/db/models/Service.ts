import mongoose, { Schema, Document, Model } from "mongoose";

/**
 * Service Interface
 */
export interface IService extends Document {
  _id: mongoose.Types.ObjectId;
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  icon: string;
  image: string;
  features: string[];
  benefits: string[];
  order: number;
  isActive: boolean;
  seo: {
    metaTitle: string;
    metaDescription: string;
    ogImage: string;
  };
  faqs: {
    question: string;
    answer: string;
  }[];
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Service Schema
 */
const ServiceSchema = new Schema<IService>(
  {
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
    shortDescription: {
      type: String,
      required: [true, "Short description is required"],
      maxlength: [200, "Short description cannot exceed 200 characters"],
    },
    description: {
      type: String,
      required: [true, "Description is required"],
    },
    icon: {
      type: String,
      default: "",
    },
    image: {
      type: String,
      default: "",
    },
    features: {
      type: [String],
      default: [],
    },
    benefits: {
      type: [String],
      default: [],
    },
    order: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    seo: {
      metaTitle: { type: String, default: "" },
      metaDescription: { type: String, default: "" },
      ogImage: { type: String, default: "" },
    },
    faqs: {
      type: [
        {
          question: { type: String, required: true },
          answer: { type: String, required: true },
        }
      ],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
ServiceSchema.index({ isActive: 1, order: 1 });

// Prevent model recompilation in development
if (mongoose.models && mongoose.models.Service) {
  delete mongoose.models.Service;
}
export const Service: Model<IService> = mongoose.model<IService>("Service", ServiceSchema);

export default Service;
