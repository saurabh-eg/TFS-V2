import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Testimonial } from "@/lib/db/models";
import { sendError, sendSuccess, sendValidationError, toPlain } from "@/lib/api/http";
import { requireAdmin } from "@/lib/api/route-auth";
import { updateTestimonialSchema } from "@/lib/validations/testimonial";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(request: NextRequest, context: { params: Promise<{ id: string }> | { id: string } }) {
  const access = await requireAdmin(request);
  if (!access.ok) {
    return sendError(access.message, access.status, access.errors);
  }

  try {
    await connectDB();
    const { id } = await context.params;
    const testimonial = await Testimonial.findById(id).lean();

    if (!testimonial) {
      return sendError("Testimonial not found", 404);
    }

    return sendSuccess(toPlain(testimonial), "Testimonial loaded");
  } catch (error: unknown) {
    if (error instanceof Error && error.name === "CastError") {
      return sendError("Invalid testimonial ID format", 400);
    }
    return sendError(
      error instanceof Error ? error.message : "Failed to fetch testimonial",
      500
    );
  }
}

export async function PUT(request: NextRequest, context: { params: Promise<{ id: string }> | { id: string } }) {
  const access = await requireAdmin(request);
  if (!access.ok) {
    return sendError(access.message, access.status, access.errors);
  }

  try {
    await connectDB();
    const { id } = await context.params;
    const testimonial = await Testimonial.findById(id);

    if (!testimonial) {
      return sendError("Testimonial not found", 404);
    }

    const body = await request.json();
    const result = updateTestimonialSchema.safeParse(body);

    if (!result.success) {
      return sendValidationError(result.error);
    }

    const data = result.data;
    Object.assign(testimonial, data);

    if (data.featured !== undefined) {
      testimonial.featured = data.featured;
    }

    if (data.isActive !== undefined) {
      testimonial.isActive = data.isActive;
    }

    await testimonial.save();

    return sendSuccess(toPlain(testimonial.toObject()), "Testimonial updated");
  } catch (error: unknown) {
    if (error instanceof Error && error.name === "CastError") {
      return sendError("Invalid testimonial ID format", 400);
    }
    return sendError(
      error instanceof Error ? error.message : "Failed to update testimonial",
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
    const testimonial = await Testimonial.findById(id);

    if (!testimonial) {
      return sendError("Testimonial not found", 404);
    }

    await testimonial.deleteOne();

    return sendSuccess(null, "Testimonial deleted");
  } catch (error: unknown) {
    if (error instanceof Error && error.name === "CastError") {
      return sendError("Invalid testimonial ID format", 400);
    }
    return sendError(
      error instanceof Error ? error.message : "Failed to delete testimonial",
      500
    );
  }
}
