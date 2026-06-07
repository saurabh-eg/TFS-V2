import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Service } from "@/lib/db/models";
import { sendError, sendSuccess, sendValidationError, toPlain } from "@/lib/api/http";
import { requireAdmin } from "@/lib/api/route-auth";
import { updateServiceSchema } from "@/lib/validations/service";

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
    const service = await Service.findById(id).lean();

    if (!service) {
      return sendError("Service not found", 404);
    }

    return sendSuccess(toPlain(service), "Service loaded");
  } catch (error: unknown) {
    if (error instanceof Error && error.name === "CastError") {
      return sendError("Invalid service ID format", 400);
    }
    return sendError(
      error instanceof Error ? error.message : "Failed to fetch service",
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
    const service = await Service.findById(id);

    if (!service) {
      return sendError("Service not found", 404);
    }

    const body = await request.json();
    const result = updateServiceSchema.safeParse(body);

    if (!result.success) {
      return sendValidationError(result.error);
    }

    const data = result.data;
    Object.assign(service, data);

    if (data.isActive !== undefined) {
      service.isActive = data.isActive;
    }

    await service.save();

    return sendSuccess(toPlain(service.toObject()), "Service updated");
  } catch (error: unknown) {
    if (error instanceof Error && error.name === "CastError") {
      return sendError("Invalid service ID format", 400);
    }
    return sendError(
      error instanceof Error ? error.message : "Failed to update service",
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
    const service = await Service.findById(id);

    if (!service) {
      return sendError("Service not found", 404);
    }

    await service.deleteOne();

    return sendSuccess(null, "Service deleted");
  } catch (error: unknown) {
    if (error instanceof Error && error.name === "CastError") {
      return sendError("Invalid service ID format", 400);
    }
    return sendError(
      error instanceof Error ? error.message : "Failed to delete service",
      500
    );
  }
}
