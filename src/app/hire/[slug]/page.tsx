import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetailClient, {
  type RelatedService,
  type ServiceCaseStudy,
} from "@/app/services/[slug]/ServiceDetailClient";
import { hirePages, getHirePage } from "@/content/hire";
import { getService } from "@/content/services";
import { getProject } from "@/lib/content/projects";
import { siteConfig } from "@/config/site";
import { getPost } from "@/lib/content/blog";

// Hire pages come from src/content/hire.ts and are built as static HTML.
export const dynamicParams = false;

export function generateStaticParams() {
  return hirePages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getHirePage(slug);
  if (!page) return { title: "Page Not Found" };
  const url = `${siteConfig.url}/hire/${page.slug}`;
  return {
    title: { absolute: page.seoTitle },
    description: page.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: page.seoTitle, description: page.metaDescription, type: "website", url },
  };
}

/** Turns "hire/<slug>", "services/<slug>" or "blog/<slug>" into a link card. */
function relatedLink(ref: string): RelatedService | undefined {
  const [kind, slug] = ref.split("/");
  if (kind === "blog") {
    const p = getPost(slug);
    return p && { href: `/blog/${p.slug}`, title: p.title, shortDescription: p.excerpt };
  }
  if (kind === "hire") {
    const p = getHirePage(slug);
    return p && { href: `/hire/${p.slug}`, title: p.title, shortDescription: p.shortDescription };
  }
  const s = getService(slug);
  return s && { href: `/services/${s.slug}`, title: s.title, shortDescription: s.shortDescription };
}

export default async function HirePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getHirePage(slug);
  if (!page) notFound();

  const url = `${siteConfig.url}/hire/${page.slug}`;

  const caseStudies: ServiceCaseStudy[] = page.projects
    .map((s) => getProject(s))
    .filter((p) => p !== undefined)
    .map((p) => ({ slug: p.slug, title: p.title, shortDescription: p.shortDescription, coverImage: p.coverImage }));

  const related = page.related.map(relatedLink).filter((r): r is RelatedService => r !== undefined);

  const schemas: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: page.title,
      description: page.description,
      serviceType: page.title,
      url,
      provider: { "@id": `${siteConfig.url}/#organization` },
      areaServed: "Worldwide",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Hire Developers", item: `${siteConfig.url}/hire` },
        { "@type": "ListItem", position: 3, name: page.title, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ];

  return (
    <>
      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <ServiceDetailClient
        service={{ ...page, label: page.title, cta: { lead: "Ready to hire", highlight: page.cta } }}
        caseStudies={caseStudies}
        related={related}
        back={{ href: "/hire", label: "All Developers" }}
        relatedHeading="Related pages"
      />
    </>
  );
}
