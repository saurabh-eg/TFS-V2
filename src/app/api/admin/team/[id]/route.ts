import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Team } from "@/lib/db/models";
import { sendError, sendSuccess, sendValidationError, toPlain } from "@/lib/api/http";
import { requireAdmin } from "@/lib/api/route-auth";
import { updateTeamSchema } from "@/lib/validations/team";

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
    const member = await Team.findById(id).lean();

    if (!member) {
      return sendError("Team member not found", 404);
    }

    return sendSuccess(toPlain(member), "Team member loaded");
  } catch (error: unknown) {
    if (error instanceof Error && error.name === "CastError") {
      return sendError("Invalid team member ID format", 400);
    }
    return sendError(
      error instanceof Error ? error.message : "Failed to fetch team member",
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
    const member = await Team.findById(id);

    if (!member) {
      return sendError("Team member not found", 404);
    }

    const body = await request.json();
    const result = updateTeamSchema.safeParse(body);

    if (!result.success) {
      return sendValidationError(result.error);
    }

    const data = result.data;

    // Auto-generate SEO fields if empty
    const name = data.name || member.name;
    const position = data.position || member.position || "Team Member";
    const bio = data.bio !== undefined ? data.bio : member.bio;
    const image = data.image !== undefined ? data.image : member.image;

    const seo = data.seo ?? { metaTitle: "", metaDescription: "", ogImage: "" };
    if (!seo.metaTitle && !member.seo?.metaTitle) {
      seo.metaTitle = `${name} - ${position} | Tech Field Solution`;
    }
    if (!seo.metaDescription && !member.seo?.metaDescription) {
      seo.metaDescription = bio
        ? `${name} is a ${position} at Tech Field Solution. ${bio.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").slice(0, 100)}`
        : `${name} is a ${position} at Tech Field Solution.`;
      seo.metaDescription = seo.metaDescription.slice(0, 160);
    }
    if (!seo.ogImage && !member.seo?.ogImage && image) {
      seo.ogImage = image;
    }
    data.seo = seo;

    Object.assign(member, data);

    if (data.isActive !== undefined) {
      member.isActive = data.isActive;
    }

    await member.save();

    return sendSuccess(toPlain(member.toObject()), "Team member updated");
  } catch (error: unknown) {
    if (error instanceof Error && error.name === "CastError") {
      return sendError("Invalid team member ID format", 400);
    }
    return sendError(
      error instanceof Error ? error.message : "Failed to update team member",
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
    const member = await Team.findById(id);

    if (!member) {
      return sendError("Team member not found", 404);
    }

    await member.deleteOne();

    return sendSuccess(null, "Team member deleted");
  } catch (error: unknown) {
    if (error instanceof Error && error.name === "CastError") {
      return sendError("Invalid team member ID format", 400);
    }
    return sendError(
      error instanceof Error ? error.message : "Failed to delete team member",
      500
    );
  }
}
