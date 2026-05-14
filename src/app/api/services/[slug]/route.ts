import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Service } from "@/lib/db/models";
import { updateServiceSchema } from "@/lib/validations";
import { sendError, sendSuccess, sendValidationError, toPlain } from "@/lib/api/http";
import { findByIdentifier } from "@/lib/api/query";
import { requireAdmin } from "@/lib/api/route-auth";

export async function GET(_: NextRequest, context: { params: Promise<{ slug: string }> | { slug: string } }) {
  try {
    await connectDB();
    const { slug } = await context.params;
    const service = await findByIdentifier(Service, slug, { isActive: true });

    if (!service) {
      return sendError("Service not found", 404);
    }

    return sendSuccess(toPlain(service), "Service loaded");
  } catch {
    return sendError("Service not available", 404);
  }
}

export async function PUT(request: NextRequest, context: { params: Promise<{ slug: string }> | { slug: string } }) {
  const access = await requireAdmin(request);
  if (!access.ok) {
    return sendError(access.message, access.status, access.errors);
  }

  try {
    await connectDB();
    const { slug } = await context.params;
    const service = await findByIdentifier(Service, slug);

    if (!service) {
      return sendError("Service not found", 404);
    }

    const body = await request.json();
    const payload = updateServiceSchema.parse(body);
    Object.assign(service, payload);
    await service.save();

    return sendSuccess(toPlain(service), "Service updated");
  } catch (error) {
    return sendValidationError(error);
  }
}

export async function DELETE(request: NextRequest, context: { params: Promise<{ slug: string }> | { slug: string } }) {
  const access = await requireAdmin(request);
  if (!access.ok) {
    return sendError(access.message, access.status, access.errors);
  }

  await connectDB();
  const { slug } = await context.params;
  const service = await findByIdentifier(Service, slug);

  if (!service) {
    return sendError("Service not found", 404);
  }

  await service.deleteOne();
  return sendSuccess(null, "Service deleted");
}
