import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Job } from "@/lib/db/models";
import { sendError, sendSuccess, sendValidationError, toPlain } from "@/lib/api/http";
import { requireAdmin } from "@/lib/api/route-auth";
import { updateJobSchema } from "@/lib/validations/job";
import slugify from "slugify";

export async function PUT(request: NextRequest, context: { params: Promise<{ id: string }> | { id: string } }) {
  const access = await requireAdmin(request);
  if (!access.ok) {
    return sendError(access.message, access.status, access.errors);
  }

  try {
    await connectDB();
    const { id } = await context.params;
    const job = await Job.findById(id);

    if (!job) {
      return sendError("Job posting not found", 404);
    }

    const body = await request.json();
    const result = updateJobSchema.safeParse(body);

    if (!result.success) {
      return sendValidationError(result.error);
    }

    const data = result.data;

    // Handle slug generation if title changed
    if (data.title && !data.slug) {
      const baseSlug = slugify(data.title, { lower: true, strict: true });
      data.slug = baseSlug;
      // check collision
      const collides = await Job.findOne({ slug: data.slug, _id: { $ne: id } });
      if (collides) {
        data.slug = `${data.slug}-${Date.now().toString().slice(-4)}`;
      }
    }

    Object.assign(job, data);
    await job.save();

    return sendSuccess(toPlain(job.toObject()), "Job posting updated successfully");
  } catch (error) {
    console.error("Admin job update error:", error);
    return sendError(
      error instanceof Error ? error.message : "Failed to update job posting",
      500
    );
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
    const job = await Job.findById(id);

    if (!job) {
      return sendError("Job posting not found", 404);
    }

    await job.deleteOne();

    return sendSuccess(null, "Job posting deleted successfully");
  } catch (error) {
    console.error("Admin job delete error:", error);
    return sendError("Failed to delete job posting", 500);
  }
}
