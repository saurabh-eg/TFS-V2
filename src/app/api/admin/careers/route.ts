import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Job } from "@/lib/db/models";
import { buildSearchFilter, parsePagination, sendError, sendSuccess, sendValidationError, toPlain } from "@/lib/api/http";
import { requireAdmin } from "@/lib/api/route-auth";
import { createJobSchema } from "@/lib/validations/job";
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
      ...buildSearchFilter(search, ["title", "department", "location", "description"]),
    };

    const [items, total] = await Promise.all([
      Job.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      Job.countDocuments(filter),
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
      "Careers loaded for administration"
    );
  } catch (error) {
    console.error("Admin careers loading error:", error);
    return sendError("Failed to load jobs", 500);
  }
}

export async function POST(request: NextRequest) {
  const access = await requireAdmin(request);
  if (!access.ok) {
    return sendError(access.message, access.status, access.errors);
  }

  try {
    const body = await request.json();
    const result = createJobSchema.safeParse(body);

    if (!result.success) {
      return sendValidationError(result.error);
    }

    const data = result.data;

    // Generate unique slug from title
    if (!data.slug) {
      const baseSlug = slugify(data.title, { lower: true, strict: true });
      data.slug = baseSlug;
    }

    await connectDB();

    // Check slug collision
    const existingJob = await Job.findOne({ slug: data.slug });
    if (existingJob) {
      data.slug = `${data.slug}-${Date.now().toString().slice(-4)}`;
    }

    const job = await Job.create(data);

    return sendSuccess(toPlain(job.toObject()), "Job posting created successfully", 201);
  } catch (error) {
    console.error("Admin job creation error:", error);
    return sendError(
      error instanceof Error ? error.message : "Failed to create job posting",
      500
    );
  }
}
