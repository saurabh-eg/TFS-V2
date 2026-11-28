import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { LenisProvider } from "@/providers/LenisProvider";
import { siteConfig } from "@/config/site";
import "./globals.css";
import { LayoutWrapper } from "@/components/layout/LayoutWrapper";
import { NavigationLoader } from "@/components/ui/navigation-loader";

/**
 * Site Metadata
 */
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.seo.defaultTitle,
    template: siteConfig.seo.titleTemplate,
  },
  description: siteConfig.seo.defaultDescription,
  keywords: [...siteConfig.seo.keywords],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.defaultDescription,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.defaultDescription,
    images: [siteConfig.ogImage],
    creator: "@techfieldsolution",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  // No site-wide canonical: each page sets its own (a root canonical made every
  // page without one, including the 404 page, point at the homepage).
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
    yandex: process.env.NEXT_PUBLIC_YANDEX_SITE_VERIFICATION || "",
    other: {
      "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || "",
    },
  },
};

/**
 * Viewport Configuration
 */
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#050505" },
    { media: "(prefers-color-scheme: light)", color: "#050505" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

/**
 * Root Layout
 * Provides global styling, fonts, and providers
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // One business entity for the whole site (replaces four overlapping
  // Organization / ProfessionalService / LocalBusiness / WebSite blocks and the
  // SearchAction for a site search that does not exist).
  const siteSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        url: siteConfig.url,
        logo: {
          "@type": "ImageObject",
          url: `${siteConfig.url}/images/logo/logo-orange-transparent.png`,
          width: 875,
          height: 509,
        },
        image: `${siteConfig.url}/images/og/og-default.jpg`,
        description:
          "Custom software, web and mobile app development, AI development, cloud and DevOps, SEO and digital marketing for startups and businesses worldwide.",
        email: siteConfig.contact.email,
        telephone: siteConfig.contact.phone,
        foundingDate: String(siteConfig.business.foundedYear),
        identifier: {
          "@type": "PropertyValue",
          propertyID: "Udyam Registration Number (MSME, Government of India)",
          value: siteConfig.registrations.udyam,
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: "Techno City, Garia",
          addressLocality: "Kolkata",
          addressRegion: "West Bengal",
          postalCode: "700152",
          addressCountry: "IN",
        },
        geo: { "@type": "GeoCoordinates", latitude: 22.4649, longitude: 88.3844 },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "18:00",
        },
        areaServed: "Worldwide",
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          email: siteConfig.contact.email,
          telephone: siteConfig.contact.phone,
          areaServed: "Worldwide",
          availableLanguage: ["English"],
        },
        sameAs: [
          siteConfig.social.linkedin,
          siteConfig.social.twitter,
          siteConfig.social.github,
          siteConfig.social.facebook,
          siteConfig.social.instagram,
          siteConfig.social.youtube,
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        publisher: { "@id": `${siteConfig.url}/#organization` },
      },
    ],
  };

  const GA_ID = "G-MGTT8X8LFX";

  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>
        {/* Google Analytics */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}');
          `}
        </Script>
        {/* Site-wide structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }}
        />
        <LenisProvider>
          <LayoutWrapper>{children}</LayoutWrapper>
          <NavigationLoader />
        </LenisProvider>
      </body>
    </html>
  );
}

