import mongoose, { Schema, Document, Model } from "mongoose";

/**
 * TeamMember Interface
 */
export interface ITeamMember extends Document {
  _id: mongoose.Types.ObjectId;
  name: string;
  slug: string;
  role: string;
  department: string;
  bio: string;
  image: string;
  social: {
    linkedin: string;
    twitter: string;
    github: string;
    email: string;
  };
  skills: string[];
  order: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * TeamMember Schema
 */
const TeamMemberSchema = new Schema<ITeamMember>(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      maxlength: [100, "Name cannot exceed 100 characters"],
    },
    slug: {
      type: String,
      required: [true, "Slug is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    role: {
      type: String,
      required: [true, "Role is required"],
    },
    department: {
      type: String,
      default: "",
    },
    bio: {
      type: String,
      default: "",
    },
    image: {
      type: String,
      default: "",
    },
    social: {
      linkedin: { type: String, default: "" },
      twitter: { type: String, default: "" },
      github: { type: String, default: "" },
      email: { type: String, default: "" },
    },
    skills: {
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
  },
  {
    timestamps: true,
  }
);

// Indexes
TeamMemberSchema.index({ slug: 1 });
TeamMemberSchema.index({ isActive: 1, order: 1 });
TeamMemberSchema.index({ department: 1, isActive: 1 });

export const TeamMember: Model<ITeamMember> =
  mongoose.models.TeamMember || mongoose.model<ITeamMember>("TeamMember", TeamMemberSchema);

export default TeamMember;
