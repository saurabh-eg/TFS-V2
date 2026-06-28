import { v2 as cloudinary } from "cloudinary";

/**
 * Cloudinary Configuration
 * Initialize cloudinary with environment variables
 */
cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

export { cloudinary };

/**
 * Cloudinary folder structure
 */
export const cloudinaryFolders = {
  services: "techfieldsolution/services",
  projects: "techfieldsolution/projects",
  blog: "techfieldsolution/blog",
  team: "techfieldsolution/team",
  testimonials: "techfieldsolution/testimonials",
  cvs: "techfieldsolution/cvs",
  general: "techfieldsolution/general",
} as const;


/**
 * Image transformation presets
 */
export const imagePresets = {
  thumbnail: {
    width: 150,
    height: 150,
    crop: "fill",
    gravity: "face",
    quality: "auto",
    format: "auto",
  },
  card: {
    width: 400,
    height: 300,
    crop: "fill",
    quality: "auto",
    format: "auto",
  },
  hero: {
    width: 1920,
    height: 1080,
    crop: "fill",
    quality: "auto:best",
    format: "auto",
  },
  og: {
    width: 1200,
    height: 630,
    crop: "fill",
    quality: "auto",
    format: "jpg",
  },
  avatar: {
    width: 200,
    height: 200,
    crop: "fill",
    gravity: "face",
    quality: "auto",
    format: "auto",
  },
  blogCover: {
    width: 800,
    height: 450,
    crop: "fill",
    quality: "auto",
    format: "auto",
  },
} as const;

export default cloudinary;
