import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog - Tech Insights, Tutorials & Industry News",
  description:
    "Stay updated with the latest trends, insights & best practices in web development, AI, cloud computing, mobile apps & digital transformation from Tech Field Solution.",
  keywords: [
    "tech blog india",
    "web development tutorials",
    "AI insights and news",
    "cloud computing blog",
    "mobile app development tips",
    "digital transformation insights",
    "programming tutorials",
    "software development best practices",
    "Next.js tutorials",
    "React development tips",
    "technology news kolkata"
  ],
  openGraph: {
    title: "Blog | Tech Field Solution",
    description:
      "Latest trends, insights & best practices in web development, AI, cloud computing & digital transformation.",
    url: "https://www.techfieldsolution.com/blog",
    type: "website",
    images: ["/images/og/og-default.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | Tech Field Solution",
    description: "Tech insights, tutorials & industry news from Tech Field Solution.",
  },
  alternates: {
    canonical: "https://www.techfieldsolution.com/blog",
  },
};

export default function BlogLayout({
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
        "name": "Blog",
        "item": "https://www.techfieldsolution.com/blog"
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
