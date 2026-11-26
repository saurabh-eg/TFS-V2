import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/**
 * robots.txt
 *
 * Search engines may crawl everything except the admin area and the API.
 * Login, signup and password pages stay crawlable on purpose: they carry
 * `noindex`, and Google can only obey that if it is allowed to fetch them.
 *
 * AI *training* crawlers are blocked (the previous policy). AI *search*
 * crawlers (ChatGPT search, Perplexity, Claude search) are allowed so the
 * site can be cited in AI answers. Google AI Overviews use Googlebot itself.
 */
const AI_TRAINING_BOTS = [
  "GPTBot",
  "ClaudeBot",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "Bytespider",
  "Amazonbot",
  "meta-externalagent",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api/"],
      },
      {
        userAgent: AI_TRAINING_BOTS,
        disallow: "/",
      },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
