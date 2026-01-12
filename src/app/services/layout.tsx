import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Services - Web Development, Mobile Apps, AI & Cloud Solutions",
  description:
    "Explore Tech Field Solution's IT services: Web Development, Mobile Apps, AI & Machine Learning, Cloud Solutions, UI/UX Design, Cybersecurity, SEO & Digital Marketing in Kolkata, India.",
  keywords: [
    "web development services kolkata",
    "mobile app development india",
    "AI solutions company",
    "machine learning services",
    "cloud solutions india",
    "UI UX design services",
    "cybersecurity services india",
    "SEO services kolkata",
    "digital marketing india",
    "software development services",
    "IT consulting kolkata",
    "custom software development",
    "Next.js development",
    "React development company"
  ],
  openGraph: {
    title: "Our Services | Tech Field Solution",
    description:
      "Web Development, Mobile Apps, AI, Cloud Solutions, UI/UX Design, Cybersecurity & Digital Marketing services in Kolkata.",
    url: "https://techfieldsolution.com/services",
    type: "website",
    images: ["/images/og/og-default.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Services | Tech Field Solution",
    description: "Web Development, Mobile Apps, AI, Cloud & more from Tech Field Solution.",
  },
  alternates: {
    canonical: "https://techfieldsolution.com/services",
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

