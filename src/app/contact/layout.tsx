import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Tech Field Solution. We'd love to hear about your project. Send us a message and we'll respond within 24 hours.",
  openGraph: {
    title: "Contact Us | Tech Field Solution",
    description:
      "Get in touch with Tech Field Solution. We'd love to hear about your project.",
    type: "website",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
