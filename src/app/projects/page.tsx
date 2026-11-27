import { ProjectsPageClient } from "./ProjectsPageClient";
import { getProjectCards } from "@/lib/content/cards";

// Static: built from content/projects/*.md at deploy time.
export default function ProjectsPage() {
  return <ProjectsPageClient initialProjects={getProjectCards()} />;
}
