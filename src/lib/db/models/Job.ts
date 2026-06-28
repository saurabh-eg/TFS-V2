import mongoose, { Schema, Document, Model } from "mongoose";

/**
 * Job Interface
 */
export interface IJob extends Document {
  _id: mongoose.Types.ObjectId;
  title: string;
  slug: string;
  type: string;
  location: string;
  department: string;
  experience: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Job Schema
 */
const JobSchema = new Schema<IJob>(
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
    type: {
      type: String,
      required: [true, "Job type is required"],
      trim: true,
    },
    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
    },
    department: {
      type: String,
      required: [true, "Department is required"],
      trim: true,
    },
    experience: {
      type: String,
      required: [true, "Experience requirement is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
    },
    responsibilities: {
      type: [String],
      required: [true, "Responsibilities are required"],
      default: [],
    },
    requirements: {
      type: [String],
      required: [true, "Requirements are required"],
      default: [],
    },
    benefits: {
      type: [String],
      required: [true, "Benefits are required"],
      default: [],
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
JobSchema.index({ isActive: 1, createdAt: -1 });

// Prevent model recompilation in development
if (mongoose.models && mongoose.models.Job) {
  delete mongoose.models.Job;
}
export const Job: Model<IJob> = mongoose.model<IJob>("Job", JobSchema);

export default Job;
