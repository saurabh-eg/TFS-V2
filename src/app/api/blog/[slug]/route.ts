import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { BlogPost } from "@/lib/db/models";
import { sendError, sendSuccess, toPlain } from "@/lib/api/http";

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
