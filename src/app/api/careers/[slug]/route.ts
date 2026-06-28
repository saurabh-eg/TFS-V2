import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Job } from "@/lib/db/models";
import { sendError, sendSuccess, toPlain } from "@/lib/api/http";
import { findByIdentifier } from "@/lib/api/query";

export async function GET(_: NextRequest, context: { params: Promise<{ slug: string }> | { slug: string } }) {
  try {
    await connectDB();
    const { slug } = await context.params;
    const job = await findByIdentifier(Job, slug, { isActive: true });

    if (!job) {
      return sendError("Job posting not found", 404);
    }

    return sendSuccess(toPlain(job), "Job loaded successfully");
  } catch (error) {
    console.error("Failed to load job posting:", error);
    return sendError("Job posting not available", 404);
  }
}
