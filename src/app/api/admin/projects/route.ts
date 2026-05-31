import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Project } from "@/lib/db/models";
import { buildSearchFilter, parsePagination, sendError, sendSuccess, toPlain } from "@/lib/api/http";
import { requireAdmin } from "@/lib/api/route-auth";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const defaultProjects = [
  {
    title: "E-Commerce Platform",
    slug: "ecommerce-platform",
    client: "FashionHub",
    category: "web",
    shortDescription:
      "A full-featured e-commerce platform with real-time inventory management, secure payment processing, and AI-powered product recommendations.",
    description:
      "A full-featured e-commerce platform with real-time inventory management, secure payment processing, and AI-powered product recommendations.",
    challenge: "",
    solution: "",
    results: "",
    coverImage: "/images/projects/project-1.webp",
    images: [],
    technologies: ["Next.js", "Node.js", "MongoDB", "Stripe"],
    liveUrl: "https://example.com/ecommerce",
    featured: true,
    isActive: true,
    seo: {
      metaTitle: "E-Commerce Platform",
      metaDescription:
        "A full-featured e-commerce platform with real-time inventory management and secure payment processing.",
      ogImage: "/images/projects/project-1.webp",
    },
  },
  {
    title: "Healthcare Mobile App",
    slug: "healthcare-app",
    client: "MediCare Plus",
    category: "mobile",
    shortDescription:
      "Patient-centric healthcare app enabling appointment booking, telemedicine consultations, health tracking, and medication reminders.",
    description:
      "Patient-centric healthcare app enabling appointment booking, telemedicine consultations, health tracking, and medication reminders.",
    challenge: "",
    solution: "",
    results: "",
    coverImage: "/images/projects/project-2.webp",
    images: [],
    technologies: ["React Native", "Firebase", "HealthKit"],
    liveUrl: "https://example.com/healthcare-app",
    featured: true,
    isActive: true,
    seo: {
      metaTitle: "Healthcare Mobile App",
      metaDescription:
        "Patient-centric healthcare app enabling appointment booking and telemedicine consultations.",
      ogImage: "/images/projects/project-2.webp",
    },
  },
  {
    title: "AI Analytics Dashboard",
    slug: "ai-analytics",
    client: "DataDrive Inc",
    category: "ai",
    shortDescription:
      "Intelligent analytics platform with predictive insights, automated reporting capabilities, and natural language query processing.",
    description:
      "Intelligent analytics platform with predictive insights, automated reporting capabilities, and natural language query processing.",
    challenge: "",
    solution: "",
    results: "",
    coverImage: "/images/projects/project-3.webp",
    images: [],
    technologies: ["Python", "TensorFlow", "React", "D3.js"],
    liveUrl: "https://example.com/ai-analytics",
    featured: true,
    isActive: true,
    seo: {
      metaTitle: "AI Analytics Dashboard",
      metaDescription:
        "Intelligent analytics platform with predictive insights and automated reporting capabilities.",
      ogImage: "/images/projects/project-3.webp",
    },
  },
  {
    title: "FinTech Solution",
    slug: "fintech-solution",
    client: "PaySecure",
    category: "cloud",
    shortDescription:
      "Secure financial technology platform with real-time transaction processing, fraud detection, and compliance automation.",
    description:
      "Secure financial technology platform with real-time transaction processing, fraud detection, and compliance automation.",
    challenge: "",
    solution: "",
    results: "",
    coverImage: "/images/projects/project-4.webp",
    images: [],
    technologies: ["AWS", "Kubernetes", "Node.js", "PostgreSQL"],
    liveUrl: "https://example.com/fintech",
    featured: false,
    isActive: true,
    seo: {
      metaTitle: "FinTech Solution",
      metaDescription:
        "Secure financial technology platform with real-time transaction processing and fraud detection.",
      ogImage: "/images/projects/project-4.webp",
    },
  },
];

async function ensureDefaultProjects() {
  const projectCount = await Project.countDocuments({});

  if (projectCount > 0) {
    return;
  }

  await Project.insertMany(defaultProjects, { ordered: false });
}

export async function GET(request: NextRequest) {
  const access = await requireAdmin(request);

  if (!access.ok) {
    return sendError(access.message, access.status, access.errors);
  }

  try {
    await connectDB();
    await ensureDefaultProjects();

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
