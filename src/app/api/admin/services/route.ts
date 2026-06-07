import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Service } from "@/lib/db/models";
import { buildSearchFilter, parsePagination, sendError, sendSuccess, sendValidationError, toPlain } from "@/lib/api/http";
import { requireAdmin } from "@/lib/api/route-auth";
import { createServiceSchema } from "@/lib/validations/service";
import slugify from "slugify";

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
    const search = request.nextUrl.searchParams.get("search");
    const status = request.nextUrl.searchParams.get("status");
    const filter = {
      ...(status === "published" ? { isActive: true } : status === "draft" ? { isActive: false } : {}),
      ...buildSearchFilter(search, ["title", "shortDescription", "description"]),
    };

    const [items, total] = await Promise.all([
      Service.find(filter).sort({ order: 1, createdAt: -1 }).skip(skip).limit(limit).lean(),
      Service.countDocuments(filter),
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
      "Services loaded"
    );
  } catch {
    return sendError("Failed to load services", 500);
  }
}

export async function POST(request: NextRequest) {
  const access = await requireAdmin(request);

  if (!access.ok) {
    return sendError(access.message, access.status, access.errors);
  }

  try {
    const body = await request.json();

    const result = createServiceSchema.safeParse(body);

    if (!result.success) {
      return sendValidationError(result.error);
    }

    const data = result.data;

    // Auto-generate slug from title if not provided
    if (!data.slug) {
      data.slug = slugify(data.title, { lower: true, strict: true });
    }

    await connectDB();

    const service = await Service.create(data);

    return sendSuccess(toPlain(service.toObject()), "Service created", 201);
  } catch (error) {
    return sendError(
      error instanceof Error ? error.message : "Failed to create service",
      500
    );
  }
}
