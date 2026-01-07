import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Team | Tech Field Solution",
  description:
    "Meet the talented team of developers, designers, and strategists at Tech Field Solution. We're passionate about delivering innovative digital solutions.",
  keywords: [
    "tech team",
    "software developers",
    "UX designers",
    "AI engineers",
    "cloud architects",
    "Tech Field Solution team",
    "technology experts",
  ],
  openGraph: {
    title: "Our Team | Tech Field Solution",
    description:
      "Meet the talented team of developers, designers, and strategists at Tech Field Solution.",
    type: "website",
    url: "/team",
  },
};

export default function TeamLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
