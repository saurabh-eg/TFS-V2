import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Testimonial } from "@/lib/db/models";
import { updateTestimonialSchema } from "@/lib/validations";
import { sendError, sendSuccess, sendValidationError, toPlain } from "@/lib/api/http";
import { requireAdmin } from "@/lib/api/route-auth";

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
    const payload = updateTestimonialSchema.parse(body);
    Object.assign(testimonial, payload);
    await testimonial.save();

    return sendSuccess(toPlain(testimonial), "Testimonial updated");
  } catch (error) {
    return sendValidationError(error);
  }
}

export async function DELETE(request: NextRequest, context: { params: Promise<{ id: string }> | { id: string } }) {
  const access = await requireAdmin(request);
  if (!access.ok) {
    return sendError(access.message, access.status, access.errors);
  }

  await connectDB();
  const { id } = await context.params;
  const testimonial = await Testimonial.findById(id);

  if (!testimonial) {
    return sendError("Testimonial not found", 404);
  }

  await testimonial.deleteOne();
  return sendSuccess(null, "Testimonial deleted");
}
