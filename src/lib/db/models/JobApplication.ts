import mongoose, { Schema, Document, Model } from "mongoose";

export type JobApplicationStatus = "applied" | "reviewing" | "interviewing" | "rejected" | "hired";

/**
 * JobApplication Interface
 */
export interface IJobApplication extends Document {
  _id: mongoose.Types.ObjectId;
  jobId: mongoose.Types.ObjectId;
  name: string;
  email: string;
  phone: string;
  linkedin: string;
  resumeUrl: string;
  resumePublicId: string;
  coverLetter: string;
  status: JobApplicationStatus;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * JobApplication Schema
 */
const JobApplicationSchema = new Schema<IJobApplication>(
  {
    jobId: {
      type: Schema.Types.ObjectId,
      ref: "Job",
      required: [true, "Job opening reference is required"],
    },
    name: {
      type: String,
      required: [true, "Candidate name is required"],
      trim: true,
      maxlength: [100, "Name cannot exceed 100 characters"],
    },
    email: {
      type: String,
      required: [true, "Candidate email is required"],
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      default: "",
      trim: true,
    },
    linkedin: {
      type: String,
      default: "",
      trim: true,
    },
    resumeUrl: {
      type: String,
      required: [true, "Resume/CV file URL is required"],
    },
    resumePublicId: {
      type: String,
      default: "",
    },
    coverLetter: {
      type: String,
      default: "",
    },
    status: {
      type: String,
      enum: ["applied", "reviewing", "interviewing", "rejected", "hired"],
      default: "applied",
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
JobApplicationSchema.index({ jobId: 1 });
JobApplicationSchema.index({ status: 1 });
JobApplicationSchema.index({ createdAt: -1 });

// Prevent model recompilation in development
if (mongoose.models && mongoose.models.JobApplication) {
  delete mongoose.models.JobApplication;
}
export const JobApplication: Model<IJobApplication> = mongoose.model<IJobApplication>(
  "JobApplication",
  JobApplicationSchema
);

export default JobApplication;
