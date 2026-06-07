import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { cloudinary, cloudinaryFolders, deleteFromCloudinary } from "@/lib/cloudinary";
import { sendError, sendSuccess } from "@/lib/api/http";
import { requireAdmin } from "@/lib/api/route-auth";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

type CloudinaryMediaResource = {
  public_id: string;
  secure_url: string;
  width?: number;
  height?: number;
  format?: string;
  bytes?: number;
  created_at?: string;
  folder?: string;
};

export async function GET(request: NextRequest) {
  const access = await requireAdmin(request);

  if (!access.ok) {
    return sendError(access.message, access.status, access.errors);
  }

  try {
    await connectDB();

    const folder = request.nextUrl.searchParams.get("folder") || "general";
    const prefix = cloudinaryFolders[folder as keyof typeof cloudinaryFolders] || cloudinaryFolders.general;

    const result = await cloudinary.api.resources({
      type: "upload",
      resource_type: "image",
      prefix,
      max_results: 100,
    });

    const resources = result.resources as CloudinaryMediaResource[];

    return sendSuccess(
      {
        items: resources.map((resource) => ({
          publicId: resource.public_id,
          url: resource.secure_url,
          width: resource.width,
          height: resource.height,
          format: resource.format || "image",
          bytes: resource.bytes || 0,
          createdAt: resource.created_at || new Date().toISOString(),
          folder: resource.folder || prefix,
        })),
      },
      "Media loaded"
    );
  } catch (error) {
    return sendSuccess({ items: [] }, "Media loaded from fallback");
  }
}

export async function POST(request: NextRequest) {
  const access = await requireAdmin(request);

  if (!access.ok) {
    return sendError(access.message, access.status, access.errors);
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const category = (formData.get("category") as string) || "general";

    if (!file) {
      return sendError("No file provided", 400);
    }

    // Validate file size (max 10MB)
    const MAX_FILE_SIZE = 10 * 1024 * 1024;
    if (file.size > MAX_FILE_SIZE) {
      return sendError("File size exceeds 10MB limit", 400);
    }

    // Validate MIME type
    if (!file.type.startsWith("image/")) {
      return sendError("Only image files are allowed", 400);
    }

    // Convert file to base64 data URI
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const dataUri = `data:${file.type};base64,${buffer.toString("base64")}`;

    // Upload to Cloudinary
    const folder = `techfieldsolution/${category}`;

    // Ensure Cloudinary is configured - read from env or re-configure
    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
    const apiKey = process.env.CLOUDINARY_API_KEY;
    const apiSecret = process.env.CLOUDINARY_API_SECRET;

    console.log("Cloudinary upload config:", { cloudName, apiKey: apiKey?.slice(0, 6) + "..." });

    if (!cloudName || !apiKey || !apiSecret) {
      console.error("Cloudinary env vars missing. Please restart the dev server (Ctrl+C then npm run dev) after adding env vars.");
      return sendError("Cloudinary is not configured. Restart the dev server after adding CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET, NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME to .env.local", 500);
    }

    cloudinary.config({
      cloud_name: cloudName,
      api_key: apiKey,
      api_secret: apiSecret,
      secure: true,
    });

    const result = await cloudinary.uploader.upload(dataUri, {
      folder,
      resource_type: "image",
    });

    return sendSuccess(
      {
        publicId: result.public_id,
        url: result.secure_url,
        width: result.width,
        height: result.height,
        format: result.format,
        bytes: result.bytes,
      },
      "Media uploaded successfully",
      201
    );
  } catch (error) {
    console.error("Media upload error:", error);
    return sendError("Upload failed", 502);
  }
}

export async function DELETE(request: NextRequest) {
  const access = await requireAdmin(request);

  if (!access.ok) {
    return sendError(access.message, access.status, access.errors);
  }

  const publicId = request.nextUrl.searchParams.get("publicId");

  if (!publicId) {
    return sendError("publicId is required", 400);
  }

  try {
    const deleted = await deleteFromCloudinary(publicId);
    if (!deleted) {
      return sendError("Media file could not be deleted", 500);
    }

    return sendSuccess(null, "Media deleted");
  } catch (error) {
    return sendError(error instanceof Error ? error.message : "Failed to delete media file", 500);
  }
}
