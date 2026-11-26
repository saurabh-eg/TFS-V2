import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us - Get a Free Quote for Your Project",
  description:
    "Contact Tech Field Solution for web development, mobile apps, AI solutions & digital transformation projects. Get a free consultation within 24 hours. Based in Kolkata, serving clients worldwide.",
  keywords: [
    "contact tech field solution",
    "hire web developers kolkata",
    "software development quote",
    "mobile app development inquiry",
    "AI project consultation",
    "IT consulting kolkata",
    "get free quote software",
    "hire developers india",
    "web development consultation",
    "digital transformation partner"
  ],
  openGraph: {
    title: "Contact Us | Tech Field Solution",
    description:
      "Get a free consultation for your web, mobile, AI or digital transformation project. Response within 24 hours.",
    url: "https://www.techfieldsolution.com/contact",
    type: "website",
    images: ["/images/og/og-default.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Tech Field Solution",
    description: "Get a free consultation for your project. Response within 24 hours.",
  },
  alternates: {
    canonical: "https://www.techfieldsolution.com/contact",
  },
};

export default function ContactLayout({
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
        "name": "Contact",
        "item": "https://www.techfieldsolution.com/contact"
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

