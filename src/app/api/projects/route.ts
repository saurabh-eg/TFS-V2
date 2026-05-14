import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Project } from "@/lib/db/models";
import { createProjectSchema } from "@/lib/validations";
import { buildSearchFilter, parsePagination, sendError, sendSuccess, sendValidationError, toPlain } from "@/lib/api/http";
import { requireAdmin } from "@/lib/api/route-auth";

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const { page, limit, skip } = parsePagination(new URL(request.url));
    const category = request.nextUrl.searchParams.get("category");
    const search = request.nextUrl.searchParams.get("search");
    const filter = {
      isActive: true,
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
      "Projects loaded from fallback"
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
    const payload = createProjectSchema.parse(body);
    const project = await Project.create(payload);

    return sendSuccess(toPlain(project), "Project created", 201);
  } catch (error) {
    return sendValidationError(error);
  }
}
