import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us - Software Company in Kolkata Since 2024",
  description:
    "Learn about Tech Field Solution — a software company in Kolkata building custom web apps, mobile apps & AI solutions since 2024. A growing team of developers, designers & strategists serving clients worldwide.",
  keywords: [
    "about tech field solution",
    "software development company kolkata",
    "IT company india",
    "web development team",
    "digital agency kolkata",
    "tech startup india",
    "software engineers kolkata",
    "full stack developers india",
    "technology company west bengal"
  ],
  openGraph: {
    title: "About Us | Tech Field Solution",
    description:
      "Learn about Tech Field Solution - a growing team of developers, designers & strategists building digital solutions since 2024.",
    url: "https://www.techfieldsolution.com/about",
    type: "website",
    images: ["/images/og/og-default.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Tech Field Solution",
    description: "A growing team of developers, designers & strategists in Kolkata building digital solutions.",
  },
  alternates: {
    canonical: "https://www.techfieldsolution.com/about",
  },
};

export default function AboutLayout({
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
        "name": "About",
        "item": "https://www.techfieldsolution.com/about"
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

