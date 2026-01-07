import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Tech Field Solution - a forward-thinking technology company delivering innovative digital solutions. Discover our mission, vision, and the team behind our success.",
  openGraph: {
    title: "About Us | Tech Field Solution",
    description:
      "Learn about Tech Field Solution - a forward-thinking technology company delivering innovative digital solutions.",
    type: "website",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
