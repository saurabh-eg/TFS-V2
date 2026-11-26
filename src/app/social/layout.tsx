import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Social Media | Tech Field Solution",
  description:
    "Follow Tech Field Solution for software development insights, company updates, tutorials, and project news.",
  alternates: {
    canonical: "https://www.techfieldsolution.com/social",
  },
  openGraph: {
    title: "Social Media | Tech Field Solution",
    description:
      "Follow Tech Field Solution for software development insights, tutorials, company updates, and project news.",
    url: "https://www.techfieldsolution.com/social",
    type: "website",
  },
};

export default function SocialLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
