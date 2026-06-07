import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Project } from "@/lib/db/models";
import { sendError, sendSuccess, sendValidationError, toPlain } from "@/lib/api/http";
import { requireAdmin } from "@/lib/api/route-auth";
import { updateProjectSchema } from "@/lib/validations/project";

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
    const project = await Project.findById(id).lean();

    if (!project) {
      return sendError("Project not found", 404);
    }

    return sendSuccess(toPlain(project), "Project loaded");
  } catch (error: unknown) {
    if (error instanceof Error && error.name === "CastError") {
      return sendError("Invalid project ID format", 400);
    }
    return sendError(
      error instanceof Error ? error.message : "Failed to fetch project",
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
    const project = await Project.findById(id);

    if (!project) {
      return sendError("Project not found", 404);
    }

    const body = await request.json();
    const result = updateProjectSchema.safeParse(body);

    if (!result.success) {
      return sendValidationError(result.error);
    }

    const data = result.data;
    Object.assign(project, data);

    if (data.featured !== undefined) {
      project.featured = data.featured;
    }

    await project.save();

    return sendSuccess(toPlain(project.toObject()), "Project updated");
  } catch (error: unknown) {
    if (error instanceof Error && error.name === "CastError") {
      return sendError("Invalid project ID format", 400);
    }
    return sendError(
      error instanceof Error ? error.message : "Failed to update project",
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
    const project = await Project.findById(id);

    if (!project) {
      return sendError("Project not found", 404);
    }

    await project.deleteOne();

    return sendSuccess(null, "Project deleted");
  } catch (error: unknown) {
    if (error instanceof Error && error.name === "CastError") {
      return sendError("Invalid project ID format", 400);
    }
    return sendError(
      error instanceof Error ? error.message : "Failed to delete project",
      500
    );
  }
}
