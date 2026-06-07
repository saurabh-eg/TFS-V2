import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Testimonial } from "@/lib/db/models";
import { parsePagination, sendError, sendSuccess, sendValidationError, toPlain } from "@/lib/api/http";
import { requireAdmin } from "@/lib/api/route-auth";
import { createTestimonialSchema } from "@/lib/validations/testimonial";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const access = await requireAdmin(request);

  if (!access.ok) {
    return sendError(access.message, access.status, access.errors);
  }

  try {
    await connectDB();

    const { page, limit, skip } = parsePagination(new URL(request.url));
    const status = request.nextUrl.searchParams.get("status");
    const featured = request.nextUrl.searchParams.get("featured");
    const filter = {
      ...(status === "published" ? { isActive: true } : status === "draft" ? { isActive: false } : {}),
      ...(featured === "true" ? { featured: true } : {}),
    };

    const [items, total] = await Promise.all([
      Testimonial.find(filter).sort({ featured: -1, order: 1, createdAt: -1 }).skip(skip).limit(limit).lean(),
      Testimonial.countDocuments(filter),
    ]);

    return sendSuccess(
      {
        items: toPlain(items),
        pagination: {
          page,
          limit,
          total,
          pages: Math.max(1, Math.ceil(total / limit)),
        },
      },
      "Testimonials loaded"
    );
  } catch {
    return sendError("Failed to load testimonials", 500);
  }
}

export async function POST(request: NextRequest) {
  const access = await requireAdmin(request);

  if (!access.ok) {
    return sendError(access.message, access.status, access.errors);
  }

  try {
    const body = await request.json();

    const result = createTestimonialSchema.safeParse(body);

    if (!result.success) {
      return sendValidationError(result.error);
    }

    const data = result.data;

    await connectDB();

    const testimonial = await Testimonial.create(data);

    return sendSuccess(toPlain(testimonial.toObject()), "Testimonial created", 201);
  } catch (error) {
    return sendError(
      error instanceof Error ? error.message : "Failed to create testimonial",
      500
    );
  }
}
