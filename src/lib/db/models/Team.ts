import mongoose, { Schema, Document, Model } from "mongoose";

export interface ITeam extends Document {
  _id: mongoose.Types.ObjectId;
  name: string;
  slug: string;
  position: string;
  bio: string;
  image: string;
  email?: string;
  phone: string;
  social: {
    twitter: string;
    linkedin: string;
    github: string;
    portfolio: string;
  };
  order: number;
  isActive: boolean;
  seo: {
    metaTitle: string;
    metaDescription: string;
    ogImage: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

const TeamSchema = new Schema<ITeam>(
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
    position: {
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
    email: {
      type: String,
      default: "",
    },
    phone: {
      type: String,
      default: "",
    },
    social: {
      twitter: { type: String, default: "" },
      linkedin: { type: String, default: "" },
      github: { type: String, default: "" },
      portfolio: { type: String, default: "" },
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
  },
  {
    timestamps: true,
  }
);

TeamSchema.index({ isActive: 1, order: 1 });

export const Team: Model<ITeam> =
  mongoose.models.Team || mongoose.model<ITeam>("Team", TeamSchema);

export default Team;
