import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Careers - Join Our Team of Innovators",
    description:
        "Careers at Tech Field Solution, a software company in Kolkata. See current openings for developers, designers and marketers, or send us your CV.",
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
        "join tech field solution"
    ],
    openGraph: {
        title: "Careers | Tech Field Solution",
        description:
            "See current openings at Tech Field Solution, or send us your CV.",
        url: "https://www.techfieldsolution.com/careers",
        type: "website",
        images: ["/images/og/og-default.jpg"],
    },
    twitter: {
        card: "summary_large_image",
        title: "Careers | Tech Field Solution",
        description: "See current openings at Tech Field Solution, or send us your CV.",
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
