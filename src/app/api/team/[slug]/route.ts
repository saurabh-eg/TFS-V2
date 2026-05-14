import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Team } from "@/lib/db/models";
import { updateTeamSchema } from "@/lib/validations";
import { sendError, sendSuccess, sendValidationError, toPlain } from "@/lib/api/http";
import { findByIdentifier } from "@/lib/api/query";
import { requireAdmin } from "@/lib/api/route-auth";

export async function GET(_: NextRequest, context: { params: Promise<{ slug: string }> | { slug: string } }) {
  try {
    await connectDB();
    const { slug } = await context.params;
    const member = await findByIdentifier(Team, slug, { isActive: true });

    if (!member) {
      return sendError("Team member not found", 404);
    }

    return sendSuccess(toPlain(member), "Team member loaded");
  } catch {
    return sendError("Team member not available", 404);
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
    const member = await findByIdentifier(Team, slug);

    if (!member) {
      return sendError("Team member not found", 404);
    }

    const body = await request.json();
    const payload = updateTeamSchema.parse(body);
    Object.assign(member, payload);
    await member.save();

    return sendSuccess(toPlain(member), "Team member updated");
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
  const member = await findByIdentifier(Team, slug);

  if (!member) {
    return sendError("Team member not found", 404);
  }

  await member.deleteOne();
  return sendSuccess(null, "Team member deleted");
}
