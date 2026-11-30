/**
 * "Hire developers" pages. Each entry renders /hire/<slug>, a card on /hire
 * and a sitemap entry. They use the same layout as the service pages.
 *
 * Keep claims true: list only stacks we use in real projects, and link only
 * case studies that used that stack. No prices (owner's decision): every
 * page ends in "Get a fixed quote".
 */
import type { ServiceFAQ, ServiceFeature, ServiceStep, EngagementModel } from "./services";

export interface HirePage {
  slug: string;
  /** Short name: cards, breadcrumb, label above the H1 */
  title: string;
  /** <title> tag (absolute, about 60 characters) */
  seoTitle: string;
  metaDescription: string;
  /** H1 */
  subtitle: string;
  /** One line for the /hire cards */
  shortDescription: string;
  description: string;
  whoForHeading: string;
  whoFor: string;
  featuresHeading: string;
  features: ServiceFeature[];
  techHeading: string;
  technologies: string[];
  process: ServiceStep[];
  engagement: EngagementModel[];
  /** Case study slugs (content/projects) that used this stack */
  projects: string[];
  faqs: ServiceFAQ[];
  /** Related links: other hire pages ("hire/<slug>") or services ("services/<slug>") */
  /** "hire/<slug>", "services/<slug>" or "blog/<slug>" */
  related: string[];
  cta: string;
}

const HIRE_ENGAGEMENT: EngagementModel[] = [
  {
    name: "Dedicated developer",
    description: "A developer who works on your product every month, managed by us. Scale up or down as your roadmap changes.",
  },
  {
    name: "Fixed-price project",
    description: "For a clear scope such as an MVP or a new feature. Agreed scope, timeline and price before work starts.",
  },
  {
    name: "Time and materials",
    description: "For ongoing changes, audits and evolving scope, billed for the hours actually worked.",
  },
];

const HIRE_PROCESS: ServiceStep[] = [
  { step: "01", title: "Free call", description: "We talk through your product, your current code and what you need built." },
  { step: "02", title: "Plan and quote", description: "You get a written plan: who works on it, how we work together and a fixed quote or monthly cost." },
  { step: "03", title: "Onboarding", description: "Access to your repository, tools and channels, and a short handover from your team." },
  { step: "04", title: "Work in sprints", description: "Two-week sprints with a demo and a written update at the end of each one." },
  { step: "05", title: "Review and adjust", description: "Regular check-ins on progress and priorities. Add or reduce capacity when you need to." },
];

const COMMON_FAQS: ServiceFAQ[] = [
  {
    question: "Will I own the code?",
    answer: "Yes. The code, designs, domains and accounts are yours, and the work is committed to your repository.",
  },
  {
    question: "How do we communicate?",
    answer: "On WhatsApp and email, with regular calls at times that suit you and a written update every sprint.",
  },
  {
    question: "Do you work with clients outside India?",
    answer: "Yes. We work with clients in the US, UK, Europe, the Gulf and India.",
  },
  {
    question: "How much does it cost?",
    answer: "It depends on the scope and how many developers you need. After a free call we send a fixed quote or a monthly cost, so you know the price before any work starts.",
  },
];

export const hirePages: HirePage[] = [
  {
    slug: "react-developers",
    title: "Hire React Developers",
    seoTitle: "Hire React Developers in India | Tech Field Solution",
    metaDescription:
      "Hire React developers from India for web apps, dashboards and SaaS products. Dedicated developers or fixed-price projects, with code in your repository.",
    subtitle: "Hire React Developers for Web Apps, Dashboards and SaaS",
    shortDescription: "React developers for web apps, dashboards, portals and SaaS front ends.",
    description:
      "Add React developers to your product without hiring in-house. We build and maintain React front ends for marketplaces, booking platforms, dashboards and SaaS products, with TypeScript, clean components and fast pages.",
    whoForHeading: "Who hires our React developers",
    whoFor:
      "Startups that need a front end built or finished, product teams that need extra React capacity for a few months, and agencies that need a reliable development partner. We work with clients in the US, UK, Europe, the Gulf and India.",
    featuresHeading: "What our React developers build",
    features: [
      { title: "Web apps and SaaS front ends", description: "User accounts, roles, dashboards, settings and billing screens, built from your designs." },
      { title: "Marketplaces and booking flows", description: "Search, filters, listings, checkout and dashboards for each side of the market." },
      { title: "Admin panels and dashboards", description: "Tables, forms, charts and tools for your team to manage content, users and orders." },
      { title: "Real-time features", description: "Chat, live updates and notifications with WebSockets or Socket.IO." },
      { title: "Performance and refactoring", description: "Faster pages, cleaner components and TypeScript added to an existing React codebase." },
      { title: "API integration", description: "Connecting your React app to REST APIs, payment gateways and third-party services." },
    ],
    techHeading: "React tools we work with",
    technologies: ["React", "TypeScript", "Next.js", "Vite", "React Query", "Tailwind CSS", "Socket.IO", "REST APIs", "Playwright"],
    process: HIRE_PROCESS,
    engagement: HIRE_ENGAGEMENT,
    projects: ["worksani", "daytourguides", "visittemples", "doctorhelp"],
    faqs: [
      {
        question: "Can your React developers work on our existing codebase?",
        answer: "Yes. We start by reading the code and setting up the project locally, then agree on conventions with your team before making changes.",
      },
      {
        question: "Do you also build the back end?",
        answer: "Yes. We build APIs with Node.js, Express and NestJS, so one team can deliver the whole product if you need it.",
      },
      ...COMMON_FAQS,
    ],
    related: ["hire/nextjs-developers", "hire/nodejs-developers", "services/web-development"],
    cta: "React developers",
  },
  {
    slug: "nextjs-developers",
    title: "Hire Next.js Developers",
    seoTitle: "Hire Next.js Developers in India | Tech Field Solution",
    metaDescription:
      "Hire Next.js developers from India for fast, SEO-ready websites, web apps and SaaS. Dedicated developers or fixed-price projects, with code in your repository.",
    subtitle: "Hire Next.js Developers for Fast, SEO-Ready Websites and Web Apps",
    shortDescription: "Next.js developers for SEO-ready websites, web apps and SaaS platforms.",
    description:
      "Next.js is what we build with every day, including this website. Hire our developers to build a new Next.js site or app, move an existing site to Next.js, or speed up and fix the one you have.",
    whoForHeading: "Who hires our Next.js developers",
    whoFor:
      "Businesses that need a website that loads fast and ranks on Google, startups building a web app or SaaS, and teams moving from WordPress or an older React setup. We work with clients in the US, UK, Europe, the Gulf and India.",
    featuresHeading: "What our Next.js developers build",
    features: [
      { title: "SEO-ready websites", description: "Server-rendered pages, clean URLs, structured data, sitemaps and fast loading from day one." },
      { title: "Web apps and SaaS", description: "Accounts, roles, dashboards, subscriptions and payments with the App Router." },
      { title: "Marketplaces and booking platforms", description: "Listings, search, bookings and payments, with dashboards for each user type." },
      { title: "Migrations to Next.js", description: "Move from WordPress or a client-only React app without losing traffic or rankings." },
      { title: "Speed and Core Web Vitals", description: "Image optimisation, caching, static generation and smaller bundles for faster pages." },
      { title: "Hosting and deployment", description: "Set-up on Vercel or AWS with preview links, domains and monitoring." },
    ],
    techHeading: "Next.js tools we work with",
    technologies: ["Next.js", "React", "TypeScript", "Node.js", "MongoDB", "PostgreSQL", "Tailwind CSS", "Vercel", "AWS", "Cloudflare"],
    process: HIRE_PROCESS,
    engagement: HIRE_ENGAGEMENT,
    projects: ["daytourguides", "semesterexamcom", "visittemples"],
    faqs: [
      {
        question: "Can you move our WordPress site to Next.js?",
        answer: "Yes. We move the content, keep or redirect every URL and set up Search Console, so you keep your traffic and rankings.",
      },
      {
        question: "Do you use the App Router?",
        answer: "Yes. New projects use the App Router with server components, and we can also work on projects that use the Pages Router.",
      },
      ...COMMON_FAQS,
    ],
    related: ["hire/react-developers", "hire/nodejs-developers", "services/web-development", "blog/nextjs-to-nestjs-api-migration"],
    cta: "Next.js developers",
  },
  {
    slug: "react-native-developers",
    title: "Hire React Native Developers",
    seoTitle: "Hire React Native Developers in India | Tech Field Solution",
    metaDescription:
      "Hire React Native developers from India to build Android and iOS apps from one codebase with Expo. Dedicated developers or fixed-price projects.",
    subtitle: "Hire React Native Developers for Android and iOS Apps",
    shortDescription: "React Native and Expo developers for Android and iOS apps from one codebase.",
    description:
      "Build your Android and iOS apps from one codebase. Our React Native developers use Expo to build, test and publish apps, and connect them to your back end, payments and notifications.",
    whoForHeading: "Who hires our React Native developers",
    whoFor:
      "Founders launching their first app, businesses adding an app next to their website, and teams that need extra mobile capacity for an existing React Native app. We work with clients in the US, UK, Europe, the Gulf and India.",
    featuresHeading: "What our React Native developers build",
    features: [
      { title: "Android and iOS apps", description: "One codebase for both stores, with screens built from your designs." },
      { title: "Booking and appointment apps", description: "Slots, bookings, payments, reminders and dashboards for customers and staff." },
      { title: "Push notifications", description: "Reminders and updates sent at the right time with Firebase Cloud Messaging." },
      { title: "API and back-end integration", description: "Connecting the app to your API, or building one with Node.js." },
      { title: "Store publishing", description: "Google Play and App Store listings, privacy pages and account-deletion requirements." },
      { title: "Updates and maintenance", description: "New features, SDK upgrades and fixes for an existing app." },
    ],
    techHeading: "React Native tools we work with",
    technologies: ["React Native", "Expo", "Expo Router", "TypeScript", "Zustand", "TanStack Query", "Firebase", "Node.js", "MongoDB", "REST APIs"],
    process: HIRE_PROCESS,
    engagement: HIRE_ENGAGEMENT,
    projects: ["doctorhelp"],
    faqs: [
      {
        question: "Can one app work on both Android and iOS?",
        answer: "Yes. React Native builds both from one codebase, which usually saves time and cost compared with two separate apps.",
      },
      {
        question: "Do you publish the app to the stores?",
        answer: "Yes. We prepare the store listings and the privacy and account-deletion pages the stores require, and handle the review process with you.",
      },
      ...COMMON_FAQS,
    ],
    related: ["services/mobile-app-development", "hire/nodejs-developers", "hire/react-developers"],
    cta: "React Native developers",
  },
  {
    slug: "nodejs-developers",
    title: "Hire Node.js Developers",
    seoTitle: "Hire Node.js Developers in India | Tech Field Solution",
    metaDescription:
      "Hire Node.js developers from India for APIs, back ends, real-time features and integrations, using Express, NestJS and MongoDB. Dedicated or fixed-price.",
    subtitle: "Hire Node.js Developers for APIs, Back Ends and Real-Time Apps",
    shortDescription: "Node.js developers for APIs, back ends, real-time features and integrations.",
    description:
      "Hire Node.js developers to build and run the back end of your product: APIs, authentication, payments, real-time features and integrations, with Express or NestJS and MongoDB or PostgreSQL.",
    whoForHeading: "Who hires our Node.js developers",
    whoFor:
      "Startups that need an API behind a web or mobile app, teams that need back-end help with an existing Node.js service, and businesses connecting their systems to payment gateways and third-party tools. We work with clients in the US, UK, Europe, the Gulf and India.",
    featuresHeading: "What our Node.js developers build",
    features: [
      { title: "REST APIs", description: "Well-structured APIs for web and mobile apps, with validation and documentation." },
      { title: "Authentication and roles", description: "Sign-in with OTP, email or social accounts, with roles and permissions." },
      { title: "Payments", description: "Stripe, PayPal and Razorpay, including webhooks and refunds." },
      { title: "Real-time features", description: "Chat, live updates and notifications with WebSockets and Socket.IO." },
      { title: "Integrations", description: "Email, WhatsApp, file storage and the third-party services you already use." },
      { title: "Deployment and monitoring", description: "Set-up on AWS, a VPS or Railway, with logs, backups and uptime checks." },
    ],
    techHeading: "Node.js tools we work with",
    technologies: ["Node.js", "Express", "NestJS", "TypeScript", "MongoDB", "PostgreSQL", "Socket.IO", "JWT", "AWS", "PM2"],
    process: HIRE_PROCESS,
    engagement: HIRE_ENGAGEMENT,
    projects: ["doctorhelp", "worksani", "daytourguides", "semesterexamcom", "eruditeeducare"],
    faqs: [
      {
        question: "Express or NestJS?",
        answer: "Both. We use Express for smaller services and NestJS when a back end needs more structure, and we follow whatever your existing code uses.",
      },
      {
        question: "Can you take over an existing Node.js back end?",
        answer: "Yes. We start with a short review of the code, hosting and data, then fix the most urgent problems before adding features.",
      },
      ...COMMON_FAQS,
    ],
    related: ["hire/react-developers", "hire/nextjs-developers", "services/cloud-devops", "blog/nextjs-to-nestjs-api-migration"],
    cta: "Node.js developers",
  },
];

export function getHirePage(slug: string): HirePage | undefined {
  return hirePages.find((p) => p.slug === slug);
}
