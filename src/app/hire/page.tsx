import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { ArrowRight, CheckCircle2 } from "@/components/icons";
import { hirePages } from "@/content/hire";
import { siteConfig } from "@/config/site";

const title = "Hire React, Next.js & React Native Developers in India";
const description =
  "Hire React, Next.js, React Native and Node.js developers from India. Dedicated developers or fixed-price projects for clients in the US, UK, Europe, the Gulf and India.";

export const metadata: Metadata = {
  title: { absolute: `${title} | Tech Field Solution` },
  description,
  alternates: { canonical: `${siteConfig.url}/hire` },
  openGraph: { title, description, type: "website", url: `${siteConfig.url}/hire` },
};

const reasons = [
  "Developers who work on live client products every day",
  "Code in your repository, and the code is yours",
  "Two-week sprints with a demo and a written update",
  "Calls in hours that suit you, and 24/7 support",
  "A fixed quote or monthly cost before any work starts",
  "MSME registered (Udyam) company in Kolkata, India",
];

export default function HireIndexPage() {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      itemListElement: hirePages.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.title,
        url: `${siteConfig.url}/hire/${p.slug}`,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Hire Developers", item: `${siteConfig.url}/hire` },
      ],
    },
  ];

  return (
    <main>
      {schema.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      <Section background="default" spacing="lg" className="pt-32 md:pt-40 pb-12 md:pb-16">
        <div className="max-w-4xl">
          <span className="inline-block text-gold text-sm font-medium tracking-wider uppercase mb-6">
            Hire Developers
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold leading-[1.1] mb-8 text-white">
            Hire Developers from India for Your Web and Mobile Product
          </h1>
          <p className="text-white/60 text-lg md:text-xl leading-relaxed max-w-3xl mb-10">
            Add React, Next.js, React Native or Node.js developers to your product without hiring in-house.
            Work with a dedicated developer every month, or agree a fixed-price project with a clear scope.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-black hover:opacity-90 transition-opacity"
          >
            Get a Fixed Quote <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </Section>

      <Section background="secondary" spacing="md">
        <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-8">Choose a stack</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {hirePages.map((p) => (
            <Link
              key={p.slug}
              href={`/hire/${p.slug}`}
              className="group rounded-2xl border border-white/10 bg-card-dark/40 p-6 md:p-8 hover:border-gold/40 transition-colors"
            >
              <h3 className="text-xl font-heading font-semibold text-white group-hover:text-gold transition-colors mb-3 flex items-center gap-2">
                {p.title} <ArrowRight className="w-4 h-4" />
              </h3>
              <p className="text-white/60 leading-relaxed mb-4">{p.shortDescription}</p>
              <p className="text-white/40 text-sm">{p.technologies.slice(0, 5).join(" · ")}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section background="default" spacing="md">
        <div className="max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-8">
            Why clients hire developers from Tech Field Solution
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reasons.map((r) => (
              <li key={r} className="flex items-start gap-3 text-white/70">
                <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0 text-gold" />
                {r}
              </li>
            ))}
          </ul>
          <p className="text-white/60 mt-10">
            Want to see the work first?{" "}
            <Link href="/projects" className="text-gold hover:underline">
              Browse our case studies
            </Link>{" "}
            or read about our{" "}
            <Link href="/services/web-development" className="text-gold hover:underline">
              web development
            </Link>{" "}
            and{" "}
            <Link href="/services/mobile-app-development" className="text-gold hover:underline">
              mobile app development
            </Link>{" "}
            services.
          </p>
        </div>
      </Section>
    </main>
  );
}
