import { NextRequest } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db/connect";
import { Contact } from "@/lib/db/models";
import { sendError, sendSuccess, sendValidationError, toPlain } from "@/lib/api/http";
import { requireAdmin } from "@/lib/api/route-auth";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const updateContactSchema = z.object({
  status: z.enum(["new", "read", "replied", "archived"]).optional(),
  notes: z.string().optional(),
});

export async function GET(request: NextRequest, context: { params: Promise<{ id: string }> | { id: string } }) {
  const access = await requireAdmin(request);
  if (!access.ok) {
    return sendError(access.message, access.status, access.errors);
  }

  try {
    await connectDB();
    const { id } = await context.params;
    const contact = await Contact.findById(id).lean();

    if (!contact) {
      return sendError("Contact not found", 404);
    }

    return sendSuccess(toPlain(contact), "Contact loaded");
  } catch (error: unknown) {
    if (error instanceof Error && error.name === "CastError") {
      return sendError("Invalid contact ID format", 400);
    }
    return sendError(
      error instanceof Error ? error.message : "Failed to fetch contact",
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
    const contact = await Contact.findById(id);

    if (!contact) {
      return sendError("Contact not found", 404);
    }

    const body = await request.json();
    const result = updateContactSchema.safeParse(body);

    if (!result.success) {
      return sendValidationError(result.error);
    }

    const data = result.data;

    if (data.status !== undefined) {
      contact.status = data.status;
    }

    if (data.notes !== undefined) {
      contact.notes = data.notes;
    }

    await contact.save();

    return sendSuccess(toPlain(contact.toObject()), "Contact updated");
  } catch (error: unknown) {
    if (error instanceof Error && error.name === "CastError") {
      return sendError("Invalid contact ID format", 400);
    }
    return sendError(
      error instanceof Error ? error.message : "Failed to update contact",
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
    const contact = await Contact.findById(id);

    if (!contact) {
      return sendError("Contact not found", 404);
    }

    await contact.deleteOne();

    return sendSuccess(null, "Contact deleted");
  } catch (error: unknown) {
    if (error instanceof Error && error.name === "CastError") {
      return sendError("Invalid contact ID format", 400);
    }
    return sendError(
      error instanceof Error ? error.message : "Failed to delete contact",
      500
    );
  }
}
