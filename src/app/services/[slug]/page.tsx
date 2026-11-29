import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetailClient, { type RelatedService, type ServiceCaseStudy } from "./ServiceDetailClient";
import { services, getService } from "@/content/services";
import { getProject } from "@/lib/content/projects";
import { siteConfig } from "@/config/site";

// Service pages come from src/content/services.ts and are built as static HTML at deploy time.
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: { absolute: service.seoTitle },
    description: service.metaDescription,
    alternates: { canonical: `${siteConfig.url}/services/${service.slug}` },
    openGraph: {
      title: service.seoTitle,
      description: service.metaDescription,
      type: "website",
      url: `${siteConfig.url}/services/${service.slug}`,
    },
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const url = `${siteConfig.url}/services/${service.slug}`;

  const caseStudies: ServiceCaseStudy[] = service.projects
    .map((slug) => getProject(slug))
    .filter((p) => p !== undefined)
    .map((p) => ({ slug: p.slug, title: p.title, shortDescription: p.shortDescription, coverImage: p.coverImage }));

  const related: RelatedService[] = service.related
    .map((slug) => getService(slug))
    .filter((s) => s !== undefined)
    .map((s) => ({ href: `/services/${s.slug}`, title: s.title, shortDescription: s.shortDescription }));

  // No aggregateRating/review markup: add it only when real, on-page reviews exist
  // (Google treats invented ratings as spam).
  const schemas: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      description: service.description,
      serviceType: service.title,
      url,
      provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
      areaServed: "Worldwide",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Services", item: `${siteConfig.url}/services` },
        { "@type": "ListItem", position: 3, name: service.title, item: url },
      ],
    },
  ];

  if (service.faqs.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: service.faqs.map((faq) => ({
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
      <ServiceDetailClient service={service} caseStudies={caseStudies} related={related} />
    </>
  );
}
