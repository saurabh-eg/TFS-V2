import { NextRequest } from "next/server";
import mongoose from "mongoose";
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
    const queryId = mongoose.Types.ObjectId.isValid(id) ? new mongoose.Types.ObjectId(id) : id;
    const project = await Project.findById(queryId).lean();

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
    const queryId = mongoose.Types.ObjectId.isValid(id) ? new mongoose.Types.ObjectId(id) : id;
    const project = await Project.findById(queryId);

    if (!project) {
      return sendError("Project not found", 404);
    }

    const body = await request.json();
    const result = updateProjectSchema.safeParse(body);

    if (!result.success) {
      return sendValidationError(result.error);
    }

    const data = result.data;

    // Auto-generate SEO if empty
    if (data.seo || !project.seo?.metaTitle) {
      const seo = data.seo ?? { metaTitle: "", metaDescription: "", ogImage: "" };
      const title = data.title || project.title;
      const desc = data.shortDescription || data.description || project.shortDescription || project.description || "";
      const img = data.coverImage || project.coverImage;
      
      if (!seo.metaTitle && !project.seo?.metaTitle) {
        seo.metaTitle = `${title} | Tech Field Solution Projects`;
      }
      if (!seo.metaDescription && !project.seo?.metaDescription) {
        seo.metaDescription = desc.slice(0, 160);
      }
      if (!seo.ogImage && !project.seo?.ogImage && img) {
        seo.ogImage = img;
      }
      data.seo = seo;
    }

    // For nested objects like details, we need to deep merge
    if (data.details) {
      const existingDetails = project.details ? JSON.parse(JSON.stringify(project.details)) : {};
      project.details = {
        ...existingDetails,
        ...data.details,
      };
      delete (data as Record<string, unknown>).details;
    }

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
    const queryId = mongoose.Types.ObjectId.isValid(id) ? new mongoose.Types.ObjectId(id) : id;
    const project = await Project.findById(queryId);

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
