import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Project } from "@/lib/db/models";
import { updateProjectSchema } from "@/lib/validations";
import { sendError, sendSuccess, sendValidationError, toPlain } from "@/lib/api/http";
import { findByIdentifier } from "@/lib/api/query";
import { requireAdmin } from "@/lib/api/route-auth";

export async function GET(_: NextRequest, context: { params: Promise<{ slug: string }> | { slug: string } }) {
  try {
    await connectDB();
    const { slug } = await context.params;
    const project = await findByIdentifier(Project, slug, { isActive: true });

    if (!project) {
      return sendError("Project not found", 404);
    }

    return sendSuccess(toPlain(project), "Project loaded");
  } catch {
    return sendError("Project not available", 404);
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
    const project = await findByIdentifier(Project, slug);

    if (!project) {
      return sendError("Project not found", 404);
    }

    const body = await request.json();
    const payload = updateProjectSchema.parse(body);
    Object.assign(project, payload);
    await project.save();

    return sendSuccess(toPlain(project), "Project updated");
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
  const project = await findByIdentifier(Project, slug);

  if (!project) {
    return sendError("Project not found", 404);
  }

  await project.deleteOne();
  return sendSuccess(null, "Project deleted");
}
