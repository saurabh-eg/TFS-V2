import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { BlogPost } from "@/lib/db/models";
import { updateBlogPostSchema } from "@/lib/validations";
import { sendError, sendSuccess, sendValidationError, toPlain } from "@/lib/api/http";
import { requireAdmin } from "@/lib/api/route-auth";

export async function GET(_: NextRequest, context: { params: Promise<{ slug: string }> | { slug: string } }) {
  try {
    await connectDB();
    const { slug } = await context.params;
    const post = await BlogPost.findOne({ slug, published: true }).populate("author", "name image role").lean();

    if (!post) {
      return sendError("Blog post not found", 404);
    }

    const relatedPosts = await BlogPost.find({
      published: true,
      slug: { $ne: slug },
      category: post.category,
    })
      .sort({ publishedAt: -1 })
      .limit(3)
      .lean();

    return sendSuccess(
      {
        post: toPlain(post),
        relatedPosts: toPlain(relatedPosts),
      },
      "Blog post loaded"
    );
  } catch {
    return sendError("Blog post not available", 404);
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
    const post = await BlogPost.findOne({ slug });

    if (!post) {
      return sendError("Blog post not found", 404);
    }

    const body = await request.json();
    const payload = updateBlogPostSchema.parse(body);
    const editablePayload = { ...payload };
    delete editablePayload.author;
    Object.assign(post, editablePayload);
    await post.save();

    return sendSuccess(toPlain(post), "Blog post updated");
  } catch (error) {
    return sendValidationError(error);
  }
}

export async function DELETE(request: NextRequest, context: { params: Promise<{ slug: string }> | { slug: string } }) {
  const access = await requireAdmin(request);

  if (!access.ok) {
    return sendError(access.message, access.status, access.errors);
  }

  try {
    await connectDB();
    const { slug } = await context.params;
    const post = await BlogPost.findOne({ slug });

    if (!post) {
      return sendError("Blog post not found", 404);
    }

    await post.deleteOne();
    return sendSuccess(null, "Blog post deleted");
  } catch (error) {
    return sendValidationError(error);
  }
}
