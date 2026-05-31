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
