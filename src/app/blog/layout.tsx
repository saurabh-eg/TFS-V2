import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog | Tech Field Solution",
  description:
    "Stay updated with the latest trends, insights, and best practices in technology, development, design, and digital transformation from Tech Field Solution.",
  keywords: [
    "tech blog",
    "development tutorials",
    "web development blog",
    "AI insights",
    "digital transformation",
    "technology news",
    "programming tips",
    "software development",
  ],
  openGraph: {
    title: "Blog | Tech Field Solution",
    description:
      "Stay updated with the latest trends, insights, and best practices in technology, development, and digital transformation.",
    type: "website",
    url: "/blog",
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
