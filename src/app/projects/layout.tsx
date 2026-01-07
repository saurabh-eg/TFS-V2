import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Projects",
  description:
    "Explore our portfolio of successful projects across web development, mobile apps, AI solutions, and cloud services. See how we've helped businesses transform digitally.",
  openGraph: {
    title: "Our Projects | Tech Field Solution",
    description:
      "Explore our portfolio of successful projects across web development, mobile apps, AI solutions, and cloud services.",
    type: "website",
  },
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
