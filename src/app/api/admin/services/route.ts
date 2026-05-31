import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Service } from "@/lib/db/models";
import { buildSearchFilter, parsePagination, sendError, sendSuccess, toPlain } from "@/lib/api/http";
import { requireAdmin } from "@/lib/api/route-auth";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const defaultServices = [
  {
    title: "Web Development",
    slug: "web-development",
    shortDescription: "Build responsive and scalable web applications with modern technologies.",
    description: "Our web development services include frontend and backend development, database design, API integration, and deployment.",
    isActive: true,
    order: 1,
    icon: "Code",
  },
  {
    title: "Mobile Development",
    slug: "mobile-development",
    shortDescription: "Native and cross-platform mobile app development for iOS and Android.",
    description: "We create powerful mobile applications using React Native, Flutter, and native technologies.",
    isActive: true,
    order: 2,
    icon: "Smartphone",
  },
  {
    title: "UI/UX Design",
    slug: "ui-ux-design",
    shortDescription: "Stunning user interfaces and user experience design services.",
    description: "We design beautiful, intuitive interfaces that users love. Prototyping, wireframing, and user testing included.",
    isActive: true,
    order: 3,
    icon: "Palette",
  },
  {
    title: "Cloud Solutions",
    slug: "cloud-solutions",
    shortDescription: "AWS, Azure, and Google Cloud infrastructure and deployment services.",
    description: "Scalable cloud infrastructure, containerization, serverless solutions, and DevOps services.",
    isActive: true,
    order: 4,
    icon: "Cloud",
  },
  {
    title: "AI & Machine Learning",
    slug: "ai-machine-learning",
    shortDescription: "Intelligent solutions powered by machine learning and AI.",
    description: "Custom AI models, predictive analytics, natural language processing, and computer vision solutions.",
    isActive: true,
    order: 5,
    icon: "Brain",
  },
  {
    title: "Cybersecurity",
    slug: "cybersecurity",
    shortDescription: "Protect your digital assets with our comprehensive security solutions.",
    description: "Security audits, penetration testing, vulnerability assessment, and security compliance services.",
    isActive: true,
    order: 6,
    icon: "Shield",
  },
];

async function ensureDefaultServices() {
  const serviceCount = await Service.countDocuments({});

  if (serviceCount > 0) {
    return;
  }

  await Service.insertMany(defaultServices, { ordered: false });
}

export async function GET(request: NextRequest) {
  const access = await requireAdmin(request);

  if (!access.ok) {
    return sendError(access.message, access.status, access.errors);
  }

  try {
    await connectDB();
    await ensureDefaultServices();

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
      "Services loaded from fallback"
    );
  }
}
