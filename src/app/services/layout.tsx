import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore our comprehensive digital services including web development, mobile apps, AI solutions, cloud services, UI/UX design, and cybersecurity.",
  openGraph: {
    title: "Our Services | Tech Field Solution",
    description:
      "Explore our comprehensive digital services including web development, mobile apps, AI solutions, and more.",
    type: "website",
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
