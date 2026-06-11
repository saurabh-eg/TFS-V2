import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { FAQ } from "@/lib/db/models";
import { sendError, sendSuccess, sendValidationError, toPlain } from "@/lib/api/http";
import { requireAdmin } from "@/lib/api/route-auth";
import { updateFAQSchema } from "@/lib/validations/faq";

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
    const faq = await FAQ.findById(id).lean();

    if (!faq) {
      return sendError("FAQ not found", 404);
    }

    return sendSuccess(toPlain(faq), "FAQ loaded");
  } catch (error: unknown) {
    if (error instanceof Error && error.name === "CastError") {
      return sendError("Invalid FAQ ID format", 400);
    }
    return sendError(
      error instanceof Error ? error.message : "Failed to fetch FAQ",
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
    const faq = await FAQ.findById(id);

    if (!faq) {
      return sendError("FAQ not found", 404);
    }

    const body = await request.json();
    const result = updateFAQSchema.safeParse(body);

    if (!result.success) {
      return sendValidationError(result.error);
    }

    const data = result.data;
    Object.assign(faq, data);

    if (data.isActive !== undefined) {
      faq.isActive = data.isActive;
    }

    await faq.save();

    return sendSuccess(toPlain(faq.toObject()), "FAQ updated");
  } catch (error: unknown) {
    if (error instanceof Error && error.name === "CastError") {
      return sendError("Invalid FAQ ID format", 400);
    }
    return sendError(
      error instanceof Error ? error.message : "Failed to update FAQ",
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
    const faq = await FAQ.findById(id);

    if (!faq) {
      return sendError("FAQ not found", 404);
    }

    await faq.deleteOne();

    return sendSuccess(null, "FAQ deleted");
  } catch (error: unknown) {
    if (error instanceof Error && error.name === "CastError") {
      return sendError("Invalid FAQ ID format", 400);
    }
    return sendError(
      error instanceof Error ? error.message : "Failed to delete FAQ",
      500
    );
  }
}
