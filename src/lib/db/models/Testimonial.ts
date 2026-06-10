import mongoose, { Schema, Document, Model } from "mongoose";

/**
 * Testimonial Interface
 */
export interface ITestimonial extends Document {
  _id: mongoose.Types.ObjectId;
  clientName: string;
  clientRole: string;
  company: string;
  content: string;
  rating: number;
  image: string;
  videoUrl?: string;
  featured: boolean;
  isActive: boolean;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Testimonial Schema
 */
const TestimonialSchema = new Schema<ITestimonial>(
  {
    clientName: {
      type: String,
      required: [true, "Client name is required"],
      trim: true,
      maxlength: [100, "Client name cannot exceed 100 characters"],
    },
    clientRole: {
      type: String,
      default: "",
    },
    company: {
      type: String,
      default: "",
    },
    content: {
      type: String,
      required: [true, "Content is required"],
      maxlength: [500, "Content cannot exceed 500 characters"],
    },
    rating: {
      type: Number,
      required: [true, "Rating is required"],
      min: [1, "Rating must be at least 1"],
      max: [5, "Rating cannot exceed 5"],
      default: 5,
    },
    image: {
      type: String,
      default: "",
    },
    videoUrl: {
      type: String,
      default: "",
    },
    featured: {
      type: Boolean,
      default: false,
    },
    order: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
TestimonialSchema.index({ isActive: 1, featured: -1 });

export const Testimonial: Model<ITestimonial> =
  mongoose.models.Testimonial || mongoose.model<ITestimonial>("Testimonial", TestimonialSchema);

export default Testimonial;
