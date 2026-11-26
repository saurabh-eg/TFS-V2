import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Careers - Join Our Team of Innovators",
    description:
        "Explore exciting career opportunities at Tech Field Solution. We're hiring Full Stack Developers, UI/UX Designers, Mobile Developers & Digital Marketing Specialists. Remote-friendly roles in Kolkata.",
    keywords: [
        "tech jobs kolkata",
        "software developer jobs india",
        "full stack developer jobs",
        "UI UX designer jobs",
        "mobile developer careers",
        "digital marketing jobs kolkata",
        "remote developer jobs india",
        "IT jobs west bengal",
        "tech startup careers",
        "developer jobs 2024",
        "join tech field solution"
    ],
    openGraph: {
        title: "Careers | Tech Field Solution",
        description:
            "Join our team of innovators. Explore Full Stack, UI/UX, Mobile Development & Digital Marketing roles.",
        url: "https://www.techfieldsolution.com/careers",
        type: "website",
        images: ["/images/og/og-default.jpg"],
    },
    twitter: {
        card: "summary_large_image",
        title: "Careers | Tech Field Solution",
        description: "Join our team. Full Stack, UI/UX, Mobile & Marketing roles available.",
    },
    alternates: {
        canonical: "https://www.techfieldsolution.com/careers",
    },
};

export default function CareersLayout({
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
                "name": "Careers",
                "item": "https://www.techfieldsolution.com/careers"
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
