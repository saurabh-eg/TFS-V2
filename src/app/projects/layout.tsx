import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Projects - Portfolio & Case Studies",
  description:
    "Explore Tech Field Solution's portfolio of successful projects: E-commerce platforms, Healthcare apps, AI analytics, Fintech solutions & more. See how we transform businesses digitally.",
  keywords: [
    "web development portfolio",
    "mobile app case studies",
    "software projects india",
    "AI projects portfolio",
    "e-commerce development",
    "healthcare app development",
    "fintech solutions",
    "tech field solution projects",
    "digital transformation case studies",
    "Next.js portfolio",
    "React native projects"
  ],
  openGraph: {
    title: "Our Projects | Tech Field Solution",
    description:
      "Portfolio of successful projects: E-commerce, Healthcare apps, AI analytics, Fintech & more.",
    url: "https://www.techfieldsolution.com/projects",
    type: "website",
    images: ["/images/og/og-default.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Projects | Tech Field Solution",
    description: "Portfolio of successful web, mobile & AI projects from Tech Field Solution.",
  },
  alternates: {
    canonical: "https://www.techfieldsolution.com/projects",
  },
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.techfieldsolution.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Projects",
        "item": "https://www.techfieldsolution.com/projects"
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {children}
    </>
  );
}
