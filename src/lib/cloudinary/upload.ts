import { cloudinary, cloudinaryFolders } from "./config";

export interface UploadResult {
  url: string;
  publicId: string;
  width: number;
  height: number;
  format: string;
}

export interface UploadOptions {
  folder?: keyof typeof cloudinaryFolders;
  transformation?: object;
  resourceType?: "image" | "video" | "raw" | "auto";
}

/**
 * Upload file to Cloudinary
 * 
 * @example
 * const result = await uploadToCloudinary(file, { folder: "blog" });
 * console.log(result.url);
 */
export async function uploadToCloudinary(
  file: File | string,
  options: UploadOptions = {}
): Promise<UploadResult> {
  const { folder = "general", transformation, resourceType = "auto" } = options;

  let fileBuffer: string;

  if (typeof file === "string") {
    // Base64 or URL
    fileBuffer = file;
  } else {
    // File object
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    fileBuffer = `data:${file.type};base64,${buffer.toString("base64")}`;
  }

  try {
    const result = await cloudinary.uploader.upload(fileBuffer, {
      folder: cloudinaryFolders[folder],
      resource_type: resourceType,
      transformation,
    });

    return {
      url: result.secure_url,
      publicId: result.public_id,
      width: result.width,
      height: result.height,
      format: result.format,
    };
  } catch (error) {
    console.error("Cloudinary upload error:", error);
    throw new Error("Failed to upload file to Cloudinary");
  }
}

/**
 * Delete file from Cloudinary
 * 
 * @example
 * await deleteFromCloudinary("techfieldsolution/blog/image123");
 */
export async function deleteFromCloudinary(publicId: string): Promise<boolean> {
  try {
    const result = await cloudinary.uploader.destroy(publicId);
    return result.result === "ok";
  } catch (error) {
    console.error("Cloudinary delete error:", error);
    throw new Error("Failed to delete file from Cloudinary");
  }
}

/**
 * Get optimized image URL with transformations
 * 
 * @example
 * const url = getOptimizedUrl("techfieldsolution/blog/image123", {
 *   width: 800,
 *   height: 600,
 *   crop: "fill"
 * });
 */
export function getOptimizedUrl(
  publicId: string,
  options: {
    width?: number;
    height?: number;
    crop?: string;
    quality?: string | number;
    format?: string;
  } = {}
): string {
  const { width, height, crop = "limit", quality = "auto", format = "auto" } = options;

  return cloudinary.url(publicId, {
    width,
    height,
    crop,
    quality,
    fetch_format: format,
    secure: true,
  });
}

/**
 * Generate placeholder blur URL
 */
export function getBlurPlaceholder(publicId: string): string {
  return cloudinary.url(publicId, {
    width: 10,
    quality: 30,
    effect: "blur:1000",
    secure: true,
  });
}

export { cloudinary, cloudinaryFolders } from "./config";
