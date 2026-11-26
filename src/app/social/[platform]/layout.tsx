import type { Metadata } from "next";

const platformNames: Record<string, string> = {
  twitter: "X (Twitter)",
  linkedin: "LinkedIn",
  facebook: "Facebook",
  instagram: "Instagram",
  youtube: "YouTube",
  github: "GitHub",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ platform: string }>;
}): Promise<Metadata> {
  const { platform } = await params;
  const name = platformNames[platform];

  if (!name) {
    return {
      title: "Social Profile Not Found",
      robots: { index: false, follow: false },
    };
  }

  const title = `${name} | Tech Field Solution`;
  const description = `Follow Tech Field Solution on ${name} for software development insights, company updates, tutorials, and project news.`;

  return {
    title,
    description,
    alternates: {
      canonical: `https://www.techfieldsolution.com/social/${platform}`,
    },
    openGraph: {
      title,
      description,
      url: `https://www.techfieldsolution.com/social/${platform}`,
      type: "profile",
    },
  };
}

export default function SocialPlatformLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
