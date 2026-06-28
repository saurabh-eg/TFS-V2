import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { JobApplication } from "@/lib/db/models";
import { sendError, sendSuccess, toPlain } from "@/lib/api/http";
import { requireAdmin } from "@/lib/api/route-auth";

export async function PUT(request: NextRequest, context: { params: Promise<{ id: string }> | { id: string } }) {
  const access = await requireAdmin(request);
  if (!access.ok) {
    return sendError(access.message, access.status, access.errors);
  }

  try {
    await connectDB();
    const { id } = await context.params;
    const application = await JobApplication.findById(id);

    if (!application) {
      return sendError("Application not found", 404);
    }

    const { status } = await request.json();
    const validStatuses = ["applied", "reviewing", "interviewing", "rejected", "hired"];

    if (!status || !validStatuses.includes(status)) {
      return sendError(`Invalid status. Must be one of: ${validStatuses.join(", ")}`, 400);
    }

    application.status = status;
    await application.save();

    return sendSuccess(toPlain(application.toObject()), "Application status updated successfully");
  } catch (error) {
    console.error("Admin application status update error:", error);
    return sendError("Failed to update application", 500);
  }
}

export async function DELETE(request: NextRequest, context: { params: Promise<{ id: string }> | { id: string } }) {
  const access = await requireAdmin(request);
  if (!access.ok) {
    return sendError(access.message, access.status, access.errors);
  }

  try {
    await connectDB();
    const { id } = await context.params;
    const application = await JobApplication.findById(id);

    if (!application) {
      return sendError("Application not found", 404);
    }

    await application.deleteOne();

    return sendSuccess(null, "Application deleted successfully");
  } catch (error) {
    console.error("Admin application delete error:", error);
    return sendError("Failed to delete application", 500);
  }
}
