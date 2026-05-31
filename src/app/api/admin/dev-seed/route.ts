import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const defaultServices = [
  { title: "Web Development", slug: "web-development", shortDescription: "Build responsive and scalable web applications.", description: "Full-stack web development services.", isActive: true, order: 1, createdAt: new Date().toISOString() },
  { title: "Mobile Development", slug: "mobile-development", shortDescription: "Native and cross-platform mobile apps.", description: "Mobile apps using React Native and Flutter.", isActive: true, order: 2, createdAt: new Date().toISOString() },
];

const defaultProjects = [
  { title: "Acme Website", slug: "acme-website", client: "Acme Co", category: "web", shortDescription: "Corporate website rebuild.", description: "Redesigned and rebuilt corporate website.", coverImage: "/images/projects/project-1.webp", featured: true, isActive: true, createdAt: new Date().toISOString() },
  { title: "Mobile App X", slug: "mobile-app-x", client: "MobileCo", category: "mobile", shortDescription: "Cross-platform mobile app.", description: "React Native mobile app for iOS and Android.", coverImage: "/images/projects/project-2.webp", featured: false, isActive: true, createdAt: new Date().toISOString() },
];

const defaultBlog = [
  { title: "Getting Started with Next.js", slug: "getting-started-nextjs", author: "Admin", category: "Web Development", excerpt: "Intro to Next.js.", content: "...", tags: ["nextjs", "react"], featured: false, published: true, createdAt: new Date().toISOString(), publishedAt: new Date().toISOString(), _id: "dev-blog-1" },
  { title: "AI in Modern Web Development", slug: "ai-modern-web", author: "Admin", category: "AI & Machine Learning", excerpt: "AI for web apps.", content: "...", tags: ["ai", "web"], featured: false, published: true, createdAt: new Date().toISOString(), publishedAt: new Date().toISOString(), _id: "dev-blog-2" },
];

const defaultTeam = [
  { name: "John Doe", slug: "john-doe", position: "Developer", bio: "Full-stack developer.", email: "john@example.com", phone: "", image: "/images/team/john.jpg", isActive: true, order: 1, _id: "dev-team-1", createdAt: new Date().toISOString() },
  { name: "Jane Smith", slug: "jane-smith", position: "Designer", bio: "UI/UX Designer.", email: "jane@example.com", phone: "", image: "/images/team/jane.jpg", isActive: true, order: 2, _id: "dev-team-2", createdAt: new Date().toISOString() },
];

const defaultTestimonials = [
  { clientName: "CEO, Acme", clientRole: "CEO", company: "Acme Co", content: "Great work!", rating: 5, featured: true, isActive: true, order: 1, _id: "dev-test-1", createdAt: new Date().toISOString() },
  { clientName: "CTO, MobileCo", clientRole: "CTO", company: "MobileCo", content: "Fantastic mobile app.", rating: 5, featured: false, isActive: true, order: 2, _id: "dev-test-2", createdAt: new Date().toISOString() },
];

export function GET() {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ success: false, message: "Dev seed is only available in development" }, { status: 403 });
  }

  return NextResponse.json(
    {
      success: true,
      data: {
        services: { items: defaultServices, pagination: { page: 1, limit: 100, total: defaultServices.length, pages: 1 } },
        projects: { items: defaultProjects, pagination: { page: 1, limit: 100, total: defaultProjects.length, pages: 1 } },
        blog: { items: defaultBlog, pagination: { page: 1, limit: 100, total: defaultBlog.length, pages: 1 } },
        team: { items: defaultTeam, pagination: { page: 1, limit: 100, total: defaultTeam.length, pages: 1 } },
        testimonials: { items: defaultTestimonials, pagination: { page: 1, limit: 100, total: defaultTestimonials.length, pages: 1 } },
      },
    },
    { status: 200 }
  );
}
