import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { uploadToCloudinary } from "@/lib/cloudinary/upload";
import { cloudinaryFolders } from "@/lib/cloudinary/config";
import { sendError, sendSuccess, sendValidationError } from "@/lib/api/http";
import { requireAdmin } from "@/lib/api/route-auth";

const validUploadTypes = new Set(Object.keys(cloudinaryFolders));

export async function POST(request: NextRequest) {
  const access = await requireAdmin(request);

  if (!access.ok) {
    return sendError(access.message, access.status, access.errors);
  }

  try {
    await connectDB();

    const formData = await request.formData();
    const file = formData.get("file");
    const type = String(formData.get("type") || "general");

    if (!(file instanceof File)) {
      return sendError("File is required", 400);
    }

    if (!validUploadTypes.has(type)) {
      return sendError("Invalid upload type", 400);
    }

    if (!file.type.startsWith("image/")) {
      return sendError("Only image uploads are supported", 400);
    }

    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      return sendError("File size must be 5MB or less", 413);
    }

    const result = await uploadToCloudinary(file, {
      folder: type as keyof typeof cloudinaryFolders,
      resourceType: "image",
    });

    return sendSuccess(
      {
        url: result.url,
        publicId: result.publicId,
        width: result.width,
        height: result.height,
        format: result.format,
      },
      "File uploaded successfully",
      201
    );
  } catch (error) {
    return sendValidationError(error);
  }
}