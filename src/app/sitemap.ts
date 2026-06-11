import { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = siteConfig.url;

    // Static pages with their priorities
    const staticPages = [
        { url: "", priority: 1, changeFrequency: "daily" as const },
        { url: "/services", priority: 0.9, changeFrequency: "weekly" as const },
        { url: "/contact", priority: 0.9, changeFrequency: "weekly" as const },
        { url: "/careers", priority: 0.9, changeFrequency: "weekly" as const },
        { url: "/blog", priority: 0.9, changeFrequency: "daily" as const },
        { url: "/projects", priority: 0.8, changeFrequency: "weekly" as const },
        { url: "/about", priority: 0.8, changeFrequency: "monthly" as const },
        { url: "/team", priority: 0.8, changeFrequency: "monthly" as const },
        { url: "/social", priority: 0.8, changeFrequency: "weekly" as const },
        { url: "/social/twitter", priority: 0.7, changeFrequency: "weekly" as const },
        { url: "/social/linkedin", priority: 0.7, changeFrequency: "weekly" as const },
        { url: "/social/facebook", priority: 0.7, changeFrequency: "weekly" as const },
        { url: "/social/instagram", priority: 0.7, changeFrequency: "weekly" as const },
        { url: "/social/youtube", priority: 0.7, changeFrequency: "weekly" as const },
        { url: "/social/github", priority: 0.7, changeFrequency: "weekly" as const },
        { url: "/login", priority: 0.5, changeFrequency: "monthly" as const },
        { url: "/privacy-policy", priority: 0.2, changeFrequency: "yearly" as const },
        { url: "/terms-and-conditions", priority: 0.2, changeFrequency: "yearly" as const },
    ];

    // Service pages
    const servicePages = [
        "/services/web-development",
        "/services/mobile-development",
        "/services/ai-machine-learning",
        "/services/cloud-solutions",
        "/services/digital-marketing",
        "/services/seo",
        "/services/ecommerce",
    ].map((url) => ({
        url,
        priority: 0.8,
        changeFrequency: "monthly" as const,
    }));

    const allPages = [...staticPages, ...servicePages];

    return allPages.map((page) => ({
        url: `${baseUrl}${page.url}`,
        lastModified: new Date(),
        changeFrequency: page.changeFrequency,
        priority: page.priority,
    }));
}
