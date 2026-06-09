import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Project } from "@/lib/db/models";
import { buildSearchFilter, parsePagination, sendError, sendSuccess, sendValidationError, toPlain } from "@/lib/api/http";
import { requireAdmin } from "@/lib/api/route-auth";
import { createProjectSchema } from "@/lib/validations/project";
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
    const category = request.nextUrl.searchParams.get("category");
    const filter = {
      ...(status === "published" ? { isActive: true } : status === "draft" ? { isActive: false } : {}),
      ...(category && category !== "all" ? { category } : {}),
      ...buildSearchFilter(search, ["title", "shortDescription", "description", "client"]),
    };

    const [items, total] = await Promise.all([
      Project.find(filter).sort({ featured: -1, createdAt: -1 }).skip(skip).limit(limit).lean(),
      Project.countDocuments(filter),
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
      "Projects loaded"
    );
  } catch {
    return sendError("Failed to load projects", 500);
  }
}

export async function POST(request: NextRequest) {
  const access = await requireAdmin(request);

  if (!access.ok) {
    return sendError(access.message, access.status, access.errors);
  }

  try {
    const body = await request.json();

    const result = createProjectSchema.safeParse(body);

    if (!result.success) {
      return sendValidationError(result.error);
    }

    const data = result.data;

    // Auto-generate slug from title if not provided
    if (!data.slug) {
      data.slug = slugify(data.title, { lower: true, strict: true });
    }

    // Auto-generate SEO fields if empty
    if (!data.seo) {
      data.seo = { metaTitle: "", metaDescription: "", ogImage: "" };
    }
    if (!data.seo.metaTitle) {
      data.seo.metaTitle = `${data.title} | Tech Field Solution Projects`;
    }
    if (!data.seo.metaDescription) {
      data.seo.metaDescription = (data.shortDescription || data.description || "").slice(0, 160);
    }
    if (!data.seo.ogImage && data.coverImage) {
      data.seo.ogImage = data.coverImage;
    }

    await connectDB();

    const project = await Project.create(data);

    return sendSuccess(toPlain(project.toObject()), "Project created", 201);
  } catch (error) {
    return sendError(
      error instanceof Error ? error.message : "Failed to create project",
      500
    );
  }
}
