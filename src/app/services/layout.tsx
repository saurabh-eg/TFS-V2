import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Software Development & Digital Marketing Services | Tech Field Solution" },
  description:
    "Web and mobile app development, UI/UX design, AI development, cloud & DevOps, SEO, social media marketing, Google & Meta ads, domain setup and DLT registration.",
  openGraph: {
    title: "Our Services | Tech Field Solution",
    description:
      "Build: web, mobile, UI/UX, AI and cloud. Grow: SEO, social media, Google & Meta ads, domains and DLT registration.",
    url: "https://www.techfieldsolution.com/services",
    type: "website",
    images: ["/images/og/og-default.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Services | Tech Field Solution",
    description: "Web and app development, AI, cloud, SEO, social media and ads from Tech Field Solution.",
  },
  alternates: {
    canonical: "https://www.techfieldsolution.com/services",
  },
};

export default function ServicesLayout({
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
        "name": "Services",
        "item": "https://www.techfieldsolution.com/services"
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

