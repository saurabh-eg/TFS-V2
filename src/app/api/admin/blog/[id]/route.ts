import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { BlogPost } from "@/lib/db/models";
import { sendError, sendSuccess, sendValidationError, toPlain } from "@/lib/api/http";
import { requireAdmin } from "@/lib/api/route-auth";
import { updateBlogPostSchema } from "@/lib/validations/blog";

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
    const post = await BlogPost.findById(id).populate("author", "name image role").lean();

    if (!post) {
      return sendError("Blog post not found", 404);
    }

    return sendSuccess(toPlain(post), "Blog post loaded");
  } catch (error: unknown) {
    if (error instanceof Error && error.name === "CastError") {
      return sendError("Invalid blog post ID format", 400);
    }
    return sendError(
      error instanceof Error ? error.message : "Failed to fetch blog post",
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
    const post = await BlogPost.findById(id);

    if (!post) {
      return sendError("Blog post not found", 404);
    }

    const body = await request.json();
    const result = updateBlogPostSchema.safeParse(body);

    if (!result.success) {
      return sendValidationError(result.error);
    }

    const data = result.data;
    Object.assign(post, data);

    // Set publishedAt when published flips to true and publishedAt is not already set
    if (data.published === true && !post.publishedAt) {
      post.publishedAt = new Date();
    }

    await post.save();

    return sendSuccess(toPlain(post.toObject()), "Blog post updated");
  } catch (error: unknown) {
    if (error instanceof Error && error.name === "CastError") {
      return sendError("Invalid blog post ID format", 400);
    }
    return sendError(
      error instanceof Error ? error.message : "Failed to update blog post",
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
    const post = await BlogPost.findById(id);

    if (!post) {
      return sendError("Blog post not found", 404);
    }

    await post.deleteOne();

    return sendSuccess(null, "Blog post deleted");
  } catch (error: unknown) {
    if (error instanceof Error && error.name === "CastError") {
      return sendError("Invalid blog post ID format", 400);
    }
    return sendError(
      error instanceof Error ? error.message : "Failed to delete blog post",
      500
    );
  }
}
