import type { Metadata } from "next";
import ServiceDetailClient, {
  type DetailContent,
  type RelatedService,
  type ServiceCaseStudy,
} from "@/app/services/[slug]/ServiceDetailClient";
import { getService } from "@/content/services";
import { getProject } from "@/lib/content/projects";
import { getPost } from "@/lib/content/blog";
import { siteConfig } from "@/config/site";

/**
 * Kolkata landing page: targets "software company in kolkata" and
 * "software development company in kolkata" while the homepage stays aimed
 * at international buyers. Keep it true: real office, real services, real work.
 */

const url = `${siteConfig.url}/software-company-kolkata`;
const seoTitle = "Software Development Company in Kolkata | Tech Field Solution";
const metaDescription =
  "Software company in Garia, Kolkata. Websites, web apps, mobile apps, SEO and Google ads for Kolkata businesses, with a fixed quote and 24/7 support.";

export const metadata: Metadata = {
  title: { absolute: seoTitle },
  description: metaDescription,
  alternates: { canonical: url },
  openGraph: { title: seoTitle, description: metaDescription, type: "website", url },
};

const content: DetailContent = {
  title: "Software Development in Kolkata",
  label: "Kolkata, West Bengal",
  subtitle: "Software Development Company in Kolkata",
  description:
    "Tech Field Solution is a software company in Garia, Kolkata. We build websites, web apps, mobile apps and AI tools for businesses in Kolkata and across India, and help them get found with SEO, Google Business Profile and ads.",
  whoForHeading: "Who we work with in Kolkata",
  whoFor:
    "Shops and showrooms, clinics and diagnostic labs, schools and coaching institutes, travel agencies, manufacturers and startups across Kolkata, from Garia, Jadavpur and Behala to Salt Lake, New Town and Howrah. We also build for clients in the US, UK, Europe and the Gulf, so you get the same standards international clients get.",
  featuresHeading: "What we do for Kolkata businesses",
  features: [
    { title: "Website design and development", description: "Fast, mobile-friendly business websites built to rank on Google, with content you can update." },
    { title: "Web apps and portals", description: "Booking systems, student and customer portals, dashboards and admin panels." },
    { title: "Mobile apps", description: "Android and iOS apps for your customers or staff, published to Google Play and the App Store." },
    { title: "SEO and Google Business Profile", description: "Show up when people in Kolkata search for what you sell, on Google Search and Maps." },
    { title: "Google and Meta ads", description: "Ads on Google, Facebook and Instagram aimed at the areas of Kolkata you serve." },
    { title: "Domain, hosting, email and DLT", description: "Domain and business email set-up, hosting, and DLT registration for business SMS." },
  ],
  techHeading: "Tools and platforms we use",
  technologies: ["Next.js", "React", "React Native", "Node.js", "MongoDB", "WordPress migration", "Google Business Profile", "Google Ads", "Meta Ads", "Vercel", "AWS"],
  process: [
    { step: "01", title: "Free call", description: "Tell us about your business and what you need, on a call or WhatsApp." },
    { step: "02", title: "Fixed quote", description: "A written scope, timeline and price before any work starts." },
    { step: "03", title: "Design", description: "Page designs for your approval before development starts." },
    { step: "04", title: "Build and review", description: "Regular updates with a preview link so you can see progress." },
    { step: "05", title: "Launch", description: "Go live with Google Search Console and your Google Business Profile set up." },
    { step: "06", title: "Support", description: "24/7 support, bug fixes and optional monthly maintenance." },
  ],
  engagement: [
    { name: "Fixed-price project", description: "For websites, apps and MVPs. Agreed scope, timeline and price before work starts." },
    { name: "Monthly retainer", description: "Ongoing SEO, ads, updates or maintenance, with a monthly report." },
    { name: "Dedicated developers", description: "A developer or small team working on your product every month." },
  ],
  faqs: [
    {
      question: "Where is your office in Kolkata?",
      answer: `Our office is at ${siteConfig.contact.address}. You can reach us on ${siteConfig.contact.phone} or ${siteConfig.contact.email}.`,
    },
    {
      question: "How much does a website cost in Kolkata?",
      answer: "It depends on the number of pages and features. After a free call we send a fixed quote, so you know the full price before any work starts.",
    },
    {
      question: "Can you help my business show up on Google Maps?",
      answer: "Yes. We set up and optimise your Google Business Profile and add local SEO to your website, so you show up when people nearby search for your services.",
    },
    {
      question: "Do you only work with Kolkata businesses?",
      answer: "No. We work with businesses across India and with clients in the US, UK, Europe and the Gulf.",
    },
    {
      question: "Do you handle domain, hosting, business email and DLT registration?",
      answer: "Yes. We can register your domain, set up hosting and business email, and complete DLT registration so you can send business SMS.",
    },
    {
      question: "Do you provide support after launch?",
      answer: "Yes. We offer 24/7 support, fix bugs after launch and offer optional monthly maintenance.",
    },
  ],
  cta: { lead: "Ready to work with a", highlight: "Kolkata software company" },
};

const caseStudySlugs = ["doctorhelp", "semesterexamcom", "visittemples", "eruditeeducare", "daytourguides", "worksani"];
const relatedServices = ["web-development", "mobile-app-development", "seo"];
const relatedPosts = ["how-to-choose-software-company-kolkata", "why-small-business-kolkata-needs-website-2026"];

export default function KolkataPage() {
  const caseStudies: ServiceCaseStudy[] = caseStudySlugs
    .map((s) => getProject(s))
    .filter((p) => p !== undefined)
    .map((p) => ({ slug: p.slug, title: p.title, shortDescription: p.shortDescription, coverImage: p.coverImage }));

  const related: RelatedService[] = relatedServices
    .map((s) => getService(s))
    .filter((s) => s !== undefined)
    .map((s) => ({ href: `/services/${s.slug}`, title: s.title, shortDescription: s.shortDescription }));

  const guides: RelatedService[] = relatedPosts
    .map((s) => getPost(s))
    .filter((p) => p !== undefined)
    .map((p) => ({ href: `/blog/${p.slug}`, title: p.title, shortDescription: p.excerpt }));

  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${siteConfig.name}, ${siteConfig.contact.address}`
  )}`;

  const schemas: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Software development in Kolkata",
      serviceType: "Software development",
      description: content.description,
      url,
      provider: { "@id": `${siteConfig.url}/#organization` },
      areaServed: { "@type": "City", name: "Kolkata" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Software Company in Kolkata", item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: content.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ];

  return (
    <>
      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <ServiceDetailClient
        service={content}
        caseStudies={caseStudies}
        related={[...related, ...guides]}
        back={{ href: "/", label: "Home" }}
        relatedHeading="Services and guides"
        location={{
          heading: "Call or WhatsApp our Kolkata team",
          address: siteConfig.contact.address,
          phone: siteConfig.contact.phone,
          email: siteConfig.contact.email,
          mapUrl,
        }}
      />
    </>
  );
}
