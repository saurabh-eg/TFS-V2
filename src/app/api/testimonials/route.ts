import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Testimonial } from "@/lib/db/models";
import { createTestimonialSchema } from "@/lib/validations";
import { parsePagination, sendError, sendSuccess, sendValidationError, toPlain } from "@/lib/api/http";
import { requireAdmin } from "@/lib/api/route-auth";

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const { page, limit, skip } = parsePagination(new URL(request.url));
    const featured = request.nextUrl.searchParams.get("featured");
    const filter = featured === "true" ? { featured: true } : {};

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
    return sendSuccess(
      {
        items: [],
        pagination: {
          page: 1,
          limit: 12,
          total: 0,
          pages: 1,
        },
      },
      "Testimonials loaded from fallback"
    );
  }
}

export async function POST(request: NextRequest) {
  const access = await requireAdmin(request);
  if (!access.ok) {
    return sendError(access.message, access.status, access.errors);
  }

  try {
    await connectDB();
    const body = await request.json();
    const payload = createTestimonialSchema.parse(body);
    const testimonial = await Testimonial.create(payload);

    return sendSuccess(toPlain(testimonial), "Testimonial created", 201);
  } catch (error) {
    return sendValidationError(error);
  }
}
