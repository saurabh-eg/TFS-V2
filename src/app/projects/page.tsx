import { ProjectsPageClient } from "./ProjectsPageClient";
import { toProjectCardItem, type DBProjectItem, type ProjectCardItem } from "./project-items";

// Rendered on the server and cached; refreshed hourly so new projects appear without a deploy.
export const revalidate = 3600;

async function getProjects(): Promise<ProjectCardItem[]> {
  try {
    const { connectDB } = await import("@/lib/db/connect");
    const { Project } = await import("@/lib/db/models");
    await connectDB();

    const docs = await Project.find({ isActive: true })
      .sort({ featured: -1, createdAt: -1 })
      .limit(100)
      .lean();

    const plain = JSON.parse(JSON.stringify(docs)) as DBProjectItem[];
    return plain.map(toProjectCardItem);
  } catch (error) {
    // The client falls back to /api/projects (with skeleton cards) when this is empty.
    console.error("[projects] Could not load projects on the server:", error);
    return [];
  }
}

export default async function ProjectsPage() {
  const projects = await getProjects();
  return <ProjectsPageClient initialProjects={projects} />;
}
