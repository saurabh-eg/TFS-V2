import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectDetailClient, { type MoreProject, type ProjectPost } from "./ProjectDetailClient";
import { getAllProjects, getProject } from "@/lib/content/projects";
import { getPost } from "@/lib/content/blog";
import { siteConfig } from "@/config/site";

// Case studies come from content/projects/*.md and are built as static HTML at deploy time.
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

const absolute = (url: string) => (url.startsWith("http") ? url : `${siteConfig.url}${url}`);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project Not Found" };

  const description = project.seoDescription || project.shortDescription;
  return {
    title: project.seoTitle ? { absolute: project.seoTitle } : project.title,
    description,
    alternates: { canonical: `${siteConfig.url}/projects/${project.slug}` },
    openGraph: {
      title: project.seoTitle || `${project.title} | Tech Field Solution`,
      description,
      type: "website",
      images: [absolute(project.coverImage)],
    },
  };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const url = `${siteConfig.url}/projects/${project.slug}`;

  // Three other case studies, same industry first.
  const posts: ProjectPost[] = project.posts
    .map((s) => getPost(s))
    .filter((p) => p !== undefined)
    .map((p) => ({ slug: p.slug, title: p.title }));

  const more: MoreProject[] = getAllProjects()
    .filter((p) => p.slug !== project.slug)
    .sort((a, b) => Number(b.industry === project.industry) - Number(a.industry === project.industry))
    .slice(0, 3)
    .map((p) => ({
      slug: p.slug,
      title: p.title,
      industry: p.industry,
      shortDescription: p.shortDescription,
      coverImage: p.coverImage,
    }));
  const schemas: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Projects", item: `${siteConfig.url}/projects` },
        { "@type": "ListItem", position: 3, name: project.title, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: project.title,
      description: project.shortDescription,
      url,
      image: absolute(project.coverImage),
      creator: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
      ...(project.liveUrl ? { sameAs: project.liveUrl } : {}),
      ...(project.technologies.length ? { keywords: project.technologies.join(", ") } : {}),
    },
  ];

  if (project.faqs.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: project.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    });
  }

  return (
    <>
      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <ProjectDetailClient project={project} more={more} posts={posts} />
    </>
  );
}
