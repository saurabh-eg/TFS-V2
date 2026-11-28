/**
 * Service pages content. Edit here; each entry renders /services/<slug>,
 * a row on /services, a homepage card (first six of the "build" + "grow"
 * order below) and a sitemap entry.
 *
 * Rewritten on 2026-11-27 from the reviewed draft ("Service Pages - Draft for
 * Review"). By the owner's decision no prices are shown; every page ends in
 * "Get a fixed quote". Keep claims true: list only work and tools you deliver.
 */

export interface ServiceFeature { title: string; description: string }
export interface ServiceStep { step: string; title: string; description: string }
export interface ServiceFAQ { question: string; answer: string }
export interface EngagementModel { name: string; description: string }

export interface Service {
  slug: string;
  /** Display number on /services, e.g. "01" */
  number: string;
  /** "build" = product engineering, "grow" = marketing and setup services */
  group: "build" | "grow";
  /** Short name: menu, cards, breadcrumb, service label above the H1 */
  title: string;
  /** <title> tag (absolute, about 60 characters) */
  seoTitle: string;
  /** Meta description (about 155 characters) */
  metaDescription: string;
  /** H1 on the service page; carries the main search words */
  subtitle: string;
  /** One line for homepage cards */
  shortDescription: string;
  /** Intro paragraph under the H1 */
  description: string;
  /** "Who it is for" paragraph */
  whoFor: string;
  /** Text on the /services list */
  cardDescription: string;
  cardImage: string;
  heroImage: string;
  /** Icon name for homepage cards (optional, not rendered at the moment) */
  icon: string;
  /** H2 above the deliverables grid */
  featuresHeading: string;
  features: ServiceFeature[];
  /** H2 above the tools/stack chips */
  techHeading: string;
  technologies: string[];
  process: ServiceStep[];
  engagement: EngagementModel[];
  /** Case study slugs (content/projects) shown as proof */
  projects: string[];
  faqs: ServiceFAQ[];
  /** Related service slugs */
  related: string[];
}

const PROJECT_ENGAGEMENT: EngagementModel[] = [
  { name: "Fixed-price project", description: "For websites and well-defined MVPs. Agreed scope, timeline and price before work starts." },
  { name: "Dedicated developers", description: "A developer or small team working on your product every month, managed by us." },
  { name: "Time and materials", description: "For changes, audits and evolving scope, billed for the hours actually worked." },
];

const RETAINER_ENGAGEMENT: EngagementModel[] = [
  { name: "One-time setup or audit", description: "A fixed piece of work with a clear deliverable and a plan for what comes next." },
  { name: "Monthly retainer", description: "Ongoing work every month, with a report on what was done and the results." },
];

export const services: Service[] = [
  // ---------------------------------------------------------------- BUILD
  {
    slug: "web-development",
    number: "01",
    group: "build",
    title: "Web Development",
    seoTitle: "Custom Web Development Company | Next.js & React | Tech Field Solution",
    metaDescription: "Custom websites, web apps and SaaS platforms built with Next.js, React and Node.js. Fixed-price projects or a dedicated team, for startups and businesses worldwide.",
    subtitle: "Custom Web Development for Startups and Growing Businesses",
    shortDescription: "Fast, SEO-ready websites, web apps and SaaS platforms built with Next.js and React.",
    description: "We design and build websites, web applications and SaaS platforms that load fast, rank on Google and scale with your business, using Next.js, React and Node.js.",
    whoFor: "Startups building their first product, businesses replacing a slow or outdated website, and companies that need a marketplace, booking platform, portal or dashboard. We work with clients in the US, UK, Europe, the Gulf and India.",
    cardDescription: "Websites, web apps, SaaS platforms and marketplaces built with Next.js, React and Node.js, fast, secure and ready for SEO from day one.",
    cardImage: "/images/services/web-development.webp",
    heroImage: "/images/services/web-development.webp",
    icon: "Code",
    featuresHeading: "What our web development services include",
    features: [
      { title: "Business websites", description: "Fast Next.js websites built for SEO from day one, with content you can update." },
      { title: "Web apps and SaaS", description: "User accounts, roles, dashboards, subscriptions and payments, built to scale." },
      { title: "Marketplaces and booking platforms", description: "Listings, search, bookings, payments and dashboards for each side of the market." },
      { title: "E-commerce and payments", description: "Online stores and payment integration with Stripe, PayPal or Razorpay." },
      { title: "Admin panels and CMS", description: "Tools for your team to manage content, users, orders and leads." },
      { title: "APIs and integrations", description: "REST APIs and connections to the third-party services you already use." },
      { title: "Redesigns and migrations", description: "Move from WordPress or an older stack without losing traffic or rankings." },
    ],
    techHeading: "Web development tech stack",
    technologies: ["Next.js", "React", "TypeScript", "Node.js", "NestJS", "Express", "MongoDB", "PostgreSQL", "Tailwind CSS", "Vercel", "AWS"],
    process: [
      { step: "01", title: "Free discovery call", description: "30 minutes on your goals, users and must-have features." },
      { step: "02", title: "Scope and proposal", description: "A feature list, timeline and fixed quote or team plan." },
      { step: "03", title: "Design", description: "Wireframes and UI designs, approved before development starts." },
      { step: "04", title: "Build in sprints", description: "Two-week sprints with a demo on a staging link at the end of each." },
      { step: "05", title: "Test and launch", description: "Speed, SEO, security and cross-device checks, then go-live." },
      { step: "06", title: "Support", description: "Bug fixes after launch, then optional ongoing maintenance." },
    ],
    engagement: PROJECT_ENGAGEMENT,
    projects: ["daytourguides", "semesterexamcom", "visittemples", "eruditeeducare"],
    faqs: [
      { question: "How much does a custom website or web app cost?", answer: "It depends on the number of pages, features and integrations. After a free scoping call we send a fixed quote, so you know the full price before any work starts." },
      { question: "How long does it take to build?", answer: "A business website usually takes 3 to 5 weeks. An MVP web app usually takes 8 to 12 weeks, depending on scope." },
      { question: "Do you work with clients outside India?", answer: "Yes. We work with clients in the US, UK, Europe and the Gulf, with regular calls in hours that suit you and updates every sprint." },
      { question: "Will I own the code?", answer: "Yes. The code, designs, domains and accounts are yours." },
      { question: "Is the website built for SEO?", answer: "Yes. Fast pages, clean URLs, structured data, a sitemap and Search Console setup are part of every build." },
      { question: "Do you offer support after launch?", answer: "Yes. We fix bugs after launch and offer optional monthly maintenance for updates and new features." },
    ],
    related: ["ui-ux-design", "cloud-devops", "seo"],
  },
  {
    slug: "mobile-app-development",
    number: "02",
    group: "build",
    title: "Mobile App Development",
    seoTitle: "Mobile App Development Company | iOS & Android | Tech Field Solution",
    metaDescription: "iOS and Android apps built with React Native and Flutter, from MVP to App Store and Google Play launch. Fixed-price builds or a dedicated team.",
    subtitle: "Mobile App Development for iOS and Android",
    shortDescription: "Cross-platform iOS and Android apps, from MVP to App Store and Google Play launch.",
    description: "We build iOS and Android apps from one codebase with React Native or Flutter, together with the backend and admin panel behind them, and take them through store launch.",
    whoFor: "Founders launching an app, businesses adding an app to their website, and products that need apps for customers, staff or partners.",
    cardDescription: "Cross-platform apps for iOS and Android with React Native or Flutter, including the backend, admin panel and store launch.",
    cardImage: "/images/services/mobile-apps.webp",
    heroImage: "/images/services/mobile-apps.webp",
    icon: "Smartphone",
    featuresHeading: "What our mobile app development includes",
    features: [
      { title: "Cross-platform apps", description: "One React Native or Flutter codebase for both iOS and Android." },
      { title: "MVPs", description: "Launch the core of your idea quickly and test it with real users." },
      { title: "Booking, marketplace, health and education apps", description: "The app types we know best, with the flows users expect." },
      { title: "App features", description: "OTP sign-in, push notifications, maps, payments and in-app chat." },
      { title: "Backend and admin panel", description: "The APIs, database and dashboard that run the app." },
      { title: "Store publishing", description: "App Store and Google Play listings, policy pages and review handling." },
      { title: "Maintenance", description: "OS updates, fixes and new features after launch." },
    ],
    techHeading: "Mobile app tech stack",
    technologies: ["React Native", "Expo", "Flutter", "TypeScript", "Node.js", "Firebase", "MongoDB", "PostgreSQL", "Stripe", "Razorpay"],
    process: [
      { step: "01", title: "Free discovery call", description: "Your users, core flows and must-have features." },
      { step: "02", title: "Scope and prototype", description: "A feature list and a clickable prototype to agree the app before building." },
      { step: "03", title: "Build in sprints", description: "Test builds on your own phone through TestFlight and Google Play testing." },
      { step: "04", title: "QA on real devices", description: "iOS and Android, across screen sizes and OS versions." },
      { step: "05", title: "Store launch", description: "Listings, screenshots, submission and approval." },
      { step: "06", title: "Support and updates", description: "Fixes, OS updates and new features." },
    ],
    engagement: PROJECT_ENGAGEMENT,
    projects: ["doctorhelp", "worksani"],
    faqs: [
      { question: "How much does it cost to build an app?", answer: "It depends on the screens, features and backend the app needs. After a free scoping call we send a fixed quote for the full build." },
      { question: "React Native or Flutter?", answer: "Both build iOS and Android apps from one codebase. We recommend one based on your features, timeline and any existing code." },
      { question: "How long does an app take?", answer: "An MVP usually takes 10 to 14 weeks including store approval; larger apps take longer." },
      { question: "Do you publish the app to the App Store and Google Play?", answer: "Yes, including store listings, privacy policy and account deletion pages, and responses to store reviews." },
      { question: "Can you build the backend and admin panel too?", answer: "Yes. We build the full system: app, APIs, database and admin panel." },
    ],
    related: ["ui-ux-design", "web-development", "cloud-devops"],
  },
  {
    slug: "ui-ux-design",
    number: "03",
    group: "build",
    title: "UI/UX Design",
    seoTitle: "UI/UX Design Agency | Web & App Design | Tech Field Solution",
    metaDescription: "User research, wireframes and polished UI for websites, SaaS products and mobile apps, designed in Figma and ready for development.",
    subtitle: "UI/UX Design for Websites, SaaS and Mobile Apps",
    shortDescription: "Research, wireframes and polished UI in Figma for websites, SaaS and apps.",
    description: "We design websites, SaaS products and mobile apps that are easy to use and convert visitors into customers, from user flows to a complete design system in Figma.",
    whoFor: "Startups that need a product designed before development, and businesses whose website or app looks dated or loses users.",
    cardDescription: "UX research, wireframes, prototypes and UI design in Figma, for new products and redesigns that convert.",
    cardImage: "/images/services/ui-ux-design.webp",
    heroImage: "/images/services/ui-ux-design.webp",
    icon: "Palette",
    featuresHeading: "What our UI/UX design services include",
    features: [
      { title: "UX research and user flows", description: "Who your users are, what they need, and the shortest path to it." },
      { title: "Wireframes and prototypes", description: "Clickable prototypes to test ideas before any code is written." },
      { title: "UI design for web and mobile", description: "Polished, on-brand screens for every state of your product." },
      { title: "Design systems", description: "Reusable Figma components that keep the product consistent as it grows." },
      { title: "Conversion-focused redesigns", description: "Clearer pages and calls to action that turn visitors into enquiries." },
      { title: "Usability reviews", description: "A review of your current product with prioritised fixes." },
      { title: "Developer handoff", description: "Specs and assets for your developers, or we build it ourselves." },
    ],
    techHeading: "Design tools",
    technologies: ["Figma", "FigJam", "Framer", "Maze"],
    process: [
      { step: "01", title: "Discovery", description: "Goals, users and competitors." },
      { step: "02", title: "User flows and wireframes", description: "The structure of every key screen." },
      { step: "03", title: "Visual design", description: "UI designs with two rounds of revisions per stage." },
      { step: "04", title: "Prototype and feedback", description: "A clickable prototype you can test with users." },
      { step: "05", title: "Handoff or build", description: "Specs, assets and a design system, or development by our team." },
    ],
    engagement: [
      { name: "Fixed-price design project", description: "A website, product or redesign with an agreed scope." },
      { name: "Design and development", description: "We design and build it, so nothing is lost between the two." },
      { name: "Design retainer", description: "Ongoing design support for a growing product." },
    ],
    projects: ["daytourguides", "visittemples"],
    faqs: [
      { question: "Do you design and develop?", answer: "Yes. You can hire us for design only, or for design and development together." },
      { question: "Which design tool do you use?", answer: "Figma. You get full access to the files." },
      { question: "How many revisions are included?", answer: "Two rounds of revisions per stage; more can be added if needed." },
      { question: "Can you redesign my site without losing SEO?", answer: "Yes. We keep URLs and content structure, and add redirects where pages change." },
    ],
    related: ["web-development", "mobile-app-development", "seo"],
  },
  {
    slug: "ai-development",
    number: "04",
    group: "build",
    title: "AI Development",
    seoTitle: "AI Development & Integration Services | Chatbots & Automation | Tech Field Solution",
    metaDescription: "Add AI to your business: chatbots trained on your data, document and workflow automation, and AI features inside web and mobile apps.",
    subtitle: "AI Development: Chatbots, Automation and AI Features for Your Product",
    shortDescription: "AI chatbots, workflow automation and AI features built into your product.",
    description: "We build practical AI into your business and product: assistants that answer from your own data, automation that removes manual work, and AI features your users notice.",
    whoFor: "Businesses that want to cut manual work with AI, and products that need AI features such as search, summaries or assistants without hiring an AI team.",
    cardDescription: "Chatbots trained on your data, AI workflow automation and AI features inside your web or mobile app.",
    cardImage: "/images/services/ai-solutions.webp",
    heroImage: "/images/services/ai-solutions.webp",
    icon: "Brain",
    featuresHeading: "What our AI development services include",
    features: [
      { title: "AI chatbots on your data", description: "Assistants that answer from your documents, website or database, and cite the source." },
      { title: "AI features in apps", description: "Summaries, smart search, recommendations and translation inside your product." },
      { title: "Workflow automation", description: "Read emails, documents and forms, then take the next step automatically." },
      { title: "Model integration", description: "OpenAI, Anthropic Claude, Google Gemini or open-source models, chosen for your use case." },
      { title: "AI agents", description: "Agents that use your tools and APIs, with human approval where it matters." },
      { title: "Fast prototypes", description: "A working demo on your real data in a few weeks." },
    ],
    techHeading: "AI tech stack",
    technologies: ["Python", "Node.js", "OpenAI API", "Anthropic API", "Google Gemini", "LangChain", "pgvector", "MongoDB Atlas Vector Search", "Next.js"],
    process: [
      { step: "01", title: "Use-case workshop", description: "Where AI saves time or money, and what data you have." },
      { step: "02", title: "Prototype", description: "A working demo on your real data in 2 to 4 weeks." },
      { step: "03", title: "Evaluate", description: "Accuracy, running cost, privacy and safety checks." },
      { step: "04", title: "Production build", description: "Integrated into your product, with monitoring." },
      { step: "05", title: "Improve", description: "Feedback loops and cost tuning over time." },
    ],
    engagement: [
      { name: "AI prototype", description: "A fixed-scope demo to prove the idea on your data." },
      { name: "Production AI feature", description: "A chatbot, automation or feature built into your product." },
      { name: "Monthly AI engineering", description: "Ongoing AI work alongside your team." },
    ],
    projects: ["semesterexamcom"],
    faqs: [
      { question: "Is our data safe?", answer: "We use AI providers that do not train on your data, keep data in your own cloud where needed, and limit what the AI can access." },
      { question: "What does AI cost to run?", answer: "It depends on usage. We estimate the monthly running cost before building, and design to keep it predictable." },
      { question: "Can a chatbot answer from our documents?", answer: "Yes. That is the most common project: it answers from your files and shows where each answer came from." },
      { question: "Do we need our own AI model?", answer: "Rarely. Most projects use existing models with your data; custom training is only worth it in special cases." },
      { question: "How soon can we see something working?", answer: "A working prototype usually takes 2 to 4 weeks." },
    ],
    related: ["web-development", "mobile-app-development", "cloud-devops"],
  },
  {
    slug: "cloud-devops",
    number: "05",
    group: "build",
    title: "Cloud & DevOps",
    seoTitle: "Cloud & DevOps Services | AWS, Vercel, CI/CD | Tech Field Solution",
    metaDescription: "Cloud hosting setup, migrations, CI/CD pipelines and monitoring on AWS, Vercel and VPS, so your product stays fast, secure and online.",
    subtitle: "Cloud & DevOps: Hosting, Deployment and Monitoring Done Right",
    shortDescription: "Cloud setup, migrations, CI/CD and monitoring on AWS, Vercel and VPS.",
    description: "We set up and run the infrastructure behind your product: hosting, automatic deployments, staging environments, backups and monitoring, without a full-time DevOps hire.",
    whoFor: "Startups that need reliable hosting without a DevOps engineer, and businesses moving off shared hosting or old servers.",
    cardDescription: "Hosting setup, zero-downtime migrations, CI/CD pipelines, backups and monitoring on AWS, Vercel and VPS.",
    cardImage: "/images/services/cloud-services.webp",
    heroImage: "/images/services/cloud-services.webp",
    icon: "Cloud",
    featuresHeading: "What our cloud and DevOps services include",
    features: [
      { title: "Cloud setup", description: "AWS, Vercel, DigitalOcean or a VPS, sized for your traffic and budget." },
      { title: "Migrations", description: "Move from shared hosting or old servers without downtime." },
      { title: "CI/CD pipelines", description: "Automatic tests and deployments from GitHub." },
      { title: "Staging and production", description: "Separate environments so changes are tested before they go live." },
      { title: "Containers and servers", description: "Docker, PM2, Nginx or Caddy, configured and documented." },
      { title: "Monitoring and backups", description: "Uptime alerts, logs, backups and a recovery plan." },
      { title: "Cloudflare", description: "DNS, SSL, caching and protection in front of your site." },
    ],
    techHeading: "Cloud and DevOps tools",
    technologies: ["AWS", "Vercel", "DigitalOcean", "Docker", "GitHub Actions", "PM2", "Nginx", "Caddy", "Cloudflare", "MongoDB Atlas"],
    process: [
      { step: "01", title: "Audit", description: "Your current setup, costs and risks." },
      { step: "02", title: "Plan", description: "The target setup and migration steps." },
      { step: "03", title: "Set up and migrate", description: "Built and tested on staging first, then switched over." },
      { step: "04", title: "Hand over or manage", description: "Documentation and access, or ongoing management by us." },
    ],
    engagement: RETAINER_ENGAGEMENT,
    projects: ["daytourguides", "semesterexamcom", "eruditeeducare"],
    faqs: [
      { question: "Which cloud should we use?", answer: "For most Next.js sites, Vercel; for custom backends, AWS or a VPS. We recommend based on your traffic, team and budget." },
      { question: "Will our site go down during a migration?", answer: "No. We set up and test the new environment first, then switch DNS when everything works." },
      { question: "Do you offer server maintenance?", answer: "Yes: updates, backups, monitoring and alerts every month." },
      { question: "Can you reduce our cloud bill?", answer: "Usually. We review usage and right-size servers, storage and services." },
    ],
    related: ["web-development", "domain-hosting-email", "ai-development"],
  },
  // ----------------------------------------------------------------- GROW
  {
    slug: "seo",
    number: "06",
    group: "grow",
    title: "SEO Services",
    seoTitle: "SEO Services | Technical SEO, Content & Local SEO | Tech Field Solution",
    metaDescription: "SEO that brings customers, not just traffic: technical audits, on-page optimisation, content and Google Business Profile, with clear monthly reports.",
    subtitle: "SEO Services That Bring Customers, Not Just Traffic",
    shortDescription: "Technical SEO, on-page optimisation, content and local SEO with clear reports.",
    description: "We get your website found by the people searching for what you sell: technical fixes, on-page optimisation, content, local SEO and honest monthly reporting.",
    whoFor: "Businesses whose website gets few enquiries from Google, new sites that need to be found, and local businesses that want to appear in Google Maps.",
    cardDescription: "Technical SEO audits, on-page optimisation, content, local SEO and Google Business Profile, with monthly reports in plain language.",
    cardImage: "/images/services/data-analytics.webp",
    heroImage: "/images/services/data-analytics.webp",
    icon: "Search",
    featuresHeading: "What our SEO services include",
    features: [
      { title: "Technical SEO audits", description: "Crawl errors, page speed (Core Web Vitals), indexing and structured data." },
      { title: "On-page SEO", description: "Titles, headings, internal links and content structure for each page." },
      { title: "Keyword research", description: "The searches your buyers actually make, and a plan to target them." },
      { title: "Content", description: "Service pages, landing pages and blog posts written or optimised for search." },
      { title: "Local SEO", description: "Google Business Profile setup and optimisation, and local listings." },
      { title: "Link building", description: "Directories, PR and partnerships; no spam links." },
      { title: "Tracking and reports", description: "Search Console and Analytics setup, with monthly reports in plain language." },
    ],
    techHeading: "SEO tools we use",
    technologies: ["Google Search Console", "Google Analytics 4", "Screaming Frog", "Ahrefs", "PageSpeed Insights", "Google Business Profile"],
    process: [
      { step: "01", title: "Free audit call", description: "We review your site and Search Console data with you." },
      { step: "02", title: "Fix the foundations", description: "Technical fixes and on-page updates in the first month." },
      { step: "03", title: "Content and local", description: "A content plan, new pages and Google Business Profile in months two and three." },
      { step: "04", title: "Grow every month", description: "Content, links, tracking and a monthly report on rankings, traffic and leads." },
    ],
    engagement: RETAINER_ENGAGEMENT,
    projects: ["daytourguides"],
    faqs: [
      { question: "How long does SEO take?", answer: "Technical fixes show within weeks; competitive rankings usually take 3 to 6 months of steady work." },
      { question: "Do you guarantee first-page rankings?", answer: "No honest agency can guarantee rankings. We commit to the work, clear reporting and measurable progress." },
      { question: "Do you write the content?", answer: "Yes, or we optimise content your team writes." },
      { question: "Do you do local SEO?", answer: "Yes, including Google Business Profile and local listings." },
      { question: "What do your reports include?", answer: "Rankings, organic traffic, leads from search, the work done and what comes next." },
    ],
    related: ["social-media-marketing", "google-meta-ads", "web-development"],
  },
  {
    slug: "social-media-marketing",
    number: "07",
    group: "grow",
    title: "Social Media Marketing",
    seoTitle: "Social Media Marketing Agency | Content & Management | Tech Field Solution",
    metaDescription: "Social media management for Instagram, LinkedIn, Facebook and YouTube: content calendars, posts and reels, community management and monthly reports.",
    subtitle: "Social Media Marketing and Management",
    shortDescription: "Content calendars, posts and reels, and community management.",
    description: "We run your social media so you show up consistently and professionally: a monthly content plan, designed posts and reels, replies to your audience and clear reporting.",
    whoFor: "Businesses that want a steady, professional social presence without doing it in-house, and B2B companies building trust on LinkedIn.",
    cardDescription: "Strategy, content calendars, posts and reels, community management and reporting for Instagram, LinkedIn, Facebook and YouTube.",
    cardImage: "/images/services/seo-digital-marketing.webp",
    heroImage: "/images/services/seo-digital-marketing.webp",
    icon: "Share2",
    featuresHeading: "What our social media marketing includes",
    features: [
      { title: "Strategy and content calendar", description: "A monthly plan tied to your goals, approved before anything is posted." },
      { title: "Posts, carousels and reels", description: "Designed content with captions and hashtags." },
      { title: "Profile setup and optimisation", description: "Instagram, Facebook, LinkedIn and YouTube profiles that look complete and trustworthy." },
      { title: "Community management", description: "Replies to comments and messages." },
      { title: "LinkedIn for B2B", description: "Content for founders and company pages that builds credibility." },
      { title: "Monthly reports", description: "Reach, engagement, followers and leads." },
      { title: "Paid boosts", description: "Promote your best posts, together with our Google & Meta Ads service." },
    ],
    techHeading: "Social media tools",
    technologies: ["Meta Business Suite", "LinkedIn", "Canva", "Figma", "Buffer", "Google Analytics 4"],
    process: [
      { step: "01", title: "Brand and audience workshop", description: "Your voice, audience and goals." },
      { step: "02", title: "Monthly content calendar", description: "Planned posts, approved by you." },
      { step: "03", title: "Create and publish", description: "Design, schedule and post." },
      { step: "04", title: "Engage", description: "Replies and moderation." },
      { step: "05", title: "Report and plan", description: "Results and next month's plan." },
    ],
    engagement: [
      { name: "Monthly management", description: "Content, publishing and community management every month." },
      { name: "Content only", description: "Designed posts and reels for your team to publish." },
    ],
    projects: [],
    faqs: [
      { question: "Is social media marketing the same as SEO?", answer: "No. SEO gets you found on Google; social media builds an audience and trust on social platforms. They work best together." },
      { question: "Which platforms should we use?", answer: "For B2B, LinkedIn first. For consumer brands, Instagram and Facebook. We recommend after the workshop." },
      { question: "Do we approve posts before they go live?", answer: "Yes. Each month's calendar is approved by you before anything is published." },
      { question: "Do you create reels?", answer: "Yes, short-form reels are part of our content." },
    ],
    related: ["google-meta-ads", "seo", "ui-ux-design"],
  },
  {
    slug: "google-meta-ads",
    number: "08",
    group: "grow",
    title: "Google & Meta Ads",
    seoTitle: "Google Ads & PPC Management | Meta Ads | Tech Field Solution",
    metaDescription: "PPC management for Google Search, Performance Max, Facebook and Instagram. Campaigns built for leads and sales, with proper tracking and clear reports.",
    subtitle: "Google Ads & Meta Ads Management",
    shortDescription: "Google Ads and Facebook & Instagram ads that bring leads, with proper tracking.",
    description: "PPC management for Google Search, Performance Max, Facebook and Instagram: we plan, run and optimise campaigns that bring leads, not just clicks.",
    whoFor: "Businesses that want enquiries or sales quickly, launches that need reach now, and anyone spending on ads without clear results.",
    cardDescription: "Google Ads and Meta (Facebook & Instagram) ads management: campaigns, creatives, landing pages and conversion tracking.",
    cardImage: "/images/services/cybersecurity.webp",
    heroImage: "/images/services/cybersecurity.webp",
    icon: "Megaphone",
    featuresHeading: "What our Google Ads and Meta ads management includes",
    features: [
      { title: "Google Ads management", description: "Search, Performance Max, Display, YouTube and remarketing campaigns." },
      { title: "Meta (Facebook & Instagram) ads", description: "Lead, conversion and retargeting campaigns." },
      { title: "Research and creatives", description: "Keywords, audiences, ad copy and visuals." },
      { title: "Landing pages", description: "Pages built to convert ad clicks into enquiries, by our own developers." },
      { title: "Conversion tracking", description: "GA4, Google Tag Manager, Meta Pixel and Conversions API set up correctly." },
      { title: "Weekly optimisation", description: "Bids, keywords, audiences and A/B tests." },
      { title: "Clear reports", description: "Spend, leads, cost per lead and return on ad spend, in plain language." },
    ],
    techHeading: "Advertising tools",
    technologies: ["Google Ads", "Meta Ads Manager", "Google Analytics 4", "Google Tag Manager", "Meta Pixel", "Looker Studio"],
    process: [
      { step: "01", title: "Audit and goals", description: "Your current account, if any, and a target cost per lead." },
      { step: "02", title: "Tracking first", description: "Conversions measured correctly before spend increases." },
      { step: "03", title: "Launch", description: "Campaigns, ads and landing pages, usually within two weeks." },
      { step: "04", title: "Optimise weekly", description: "Bids, keywords, audiences and creatives." },
      { step: "05", title: "Monthly review", description: "Results and the plan for next month." },
    ],
    engagement: [
      { name: "Account setup and tracking", description: "A one-time setup of campaigns and conversion tracking." },
      { name: "Monthly management", description: "Ongoing campaign management and reporting. Ad spend is paid by you directly to Google or Meta." },
    ],
    projects: [],
    faqs: [
      { question: "What is PPC?", answer: "Pay-per-click advertising: you pay when someone clicks your ad. Google Ads and Meta ads are the most common platforms." },
      { question: "How much should we spend on ads?", answer: "It depends on your market and goals. We recommend a starting budget after the audit and adjust it as results come in." },
      { question: "Google or Meta, which is better?", answer: "Google reaches people already searching for what you sell; Meta reaches people by interest. Most businesses use both." },
      { question: "Who owns the ad accounts?", answer: "You do. We work inside your accounts with access you control." },
      { question: "How soon will we see results?", answer: "Leads often start in the first weeks; cost per lead usually improves over the first two to three months." },
    ],
    related: ["seo", "social-media-marketing", "web-development"],
  },
  {
    slug: "domain-hosting-email",
    number: "09",
    group: "grow",
    title: "Domain, Hosting & Email",
    seoTitle: "Domain, Hosting & Business Email Setup | Tech Field Solution",
    metaDescription: "Choose and buy the right domain, set up hosting and SSL, and configure business email on Google Workspace or Zoho so your emails reach the inbox.",
    subtitle: "Domain, Hosting and Business Email, Set Up Properly",
    shortDescription: "Domain purchase, DNS, hosting, SSL and business email that reaches the inbox.",
    description: "We help you get online properly: the right domain registered in your name, DNS and hosting set up with SSL, and business email that lands in the inbox, not spam.",
    whoFor: "New businesses getting online for the first time, and businesses whose emails go to spam or whose domain and hosting are scattered across accounts.",
    cardDescription: "Domain purchase in your name, DNS and Cloudflare, hosting with SSL, and Google Workspace or Zoho email with SPF, DKIM and DMARC.",
    cardImage: "/images/services/domain-hosting-email.webp",
    heroImage: "/images/services/domain-hosting-email.webp",
    icon: "Globe",
    featuresHeading: "What our domain, hosting and email setup includes",
    features: [
      { title: "Domain advice and purchase", description: "The right name and extension, registered in your name." },
      { title: "DNS management", description: "Records set up and managed, including Cloudflare." },
      { title: "Hosting and SSL", description: "Hosting for websites and apps, with HTTPS." },
      { title: "Business email", description: "you@yourcompany.com on Google Workspace, Zoho Mail or Microsoft 365." },
      { title: "Email deliverability", description: "SPF, DKIM and DMARC records so your emails reach the inbox." },
      { title: "Migrations", description: "Move email and websites from old providers without losing data." },
      { title: "One place for access", description: "A record of every account, renewal date and login owner." },
    ],
    techHeading: "Providers we work with",
    technologies: ["GoDaddy", "Namecheap", "Cloudflare", "Hostinger", "Google Workspace", "Zoho Mail", "Microsoft 365"],
    process: [
      { step: "01", title: "Short call", description: "Your brand, existing domains and email needs." },
      { step: "02", title: "Purchase and setup", description: "In your own accounts, usually within one or two working days." },
      { step: "03", title: "Testing", description: "HTTPS, email sending and receiving, and deliverability checks." },
      { step: "04", title: "Handover", description: "A one-page sheet of what was set up and where." },
    ],
    engagement: [
      { name: "One-time setup", description: "Domain, DNS, hosting and email set up and tested. Domain, hosting and email subscriptions are paid by you to the provider." },
      { name: "Ongoing management", description: "DNS changes, renewals and email users handled for you." },
    ],
    projects: [],
    faqs: [
      { question: "Whose name is the domain registered in?", answer: "Always yours. We never register client domains in our own account." },
      { question: "Google Workspace or Zoho Mail?", answer: "Google Workspace suits most teams; Zoho Mail is a lower-cost option. We help you choose." },
      { question: "Why do our emails go to spam?", answer: "Usually because SPF, DKIM or DMARC records are missing or wrong. We set them up and test them." },
      { question: "Can you move our website to a new host?", answer: "Yes, without downtime." },
    ],
    related: ["dlt-registration", "cloud-devops", "web-development"],
  },
  {
    slug: "dlt-registration",
    number: "10",
    group: "grow",
    title: "DLT Registration",
    seoTitle: "DLT Registration for SMS | Sender ID & Template Approval | Tech Field Solution",
    metaDescription: "End-to-end DLT registration in India: principal entity registration, sender ID and SMS template approval, and SMS gateway setup for OTPs and alerts.",
    subtitle: "DLT Registration for Business SMS in India",
    shortDescription: "DLT entity, sender ID and template registration, and SMS setup for OTPs and alerts.",
    description: "Every business that sends SMS in India must register on a DLT platform. We handle the whole process, from entity registration to approved templates and a working SMS integration in your app or website.",
    whoFor: "Indian businesses and apps that send OTPs, order updates, reminders or promotional SMS, and teams whose messages stopped delivering because templates were not registered.",
    cardDescription: "Principal entity, sender ID and SMS template registration on DLT, plus SMS gateway setup for OTP login and alerts.",
    cardImage: "/images/services/dlt-registration.webp",
    heroImage: "/images/services/dlt-registration.webp",
    icon: "MessageSquare",
    featuresHeading: "What our DLT registration service includes",
    features: [
      { title: "Principal entity registration", description: "Registration of your business on an operator DLT portal." },
      { title: "Sender ID (header) registration", description: "Headers for service, transactional and promotional messages." },
      { title: "SMS template approval", description: "Templates drafted to pass operator checks, with variables set up correctly." },
      { title: "Consent templates", description: "For promotional messages that need recorded consent." },
      { title: "Link and number whitelisting", description: "URLs and call-back numbers used inside your messages." },
      { title: "SMS provider linking", description: "Your DLT entity connected with your SMS provider." },
      { title: "SMS integration", description: "OTP login, alerts and notifications in your website or app." },
      { title: "Delivery troubleshooting", description: "Fixes for rejected templates and failed messages." },
    ],
    techHeading: "What we work with",
    technologies: ["Operator DLT portals", "SMS gateway APIs", "OTP integration", "Node.js", "Next.js", "React Native"],
    process: [
      { step: "01", title: "Document check", description: "We send you the exact list of documents the portal needs." },
      { step: "02", title: "Entity registration", description: "Prepared and submitted for you; approval usually takes a few working days." },
      { step: "03", title: "Headers and templates", description: "Drafted to pass the rules, then submitted." },
      { step: "04", title: "Connect and test", description: "Linked with your SMS provider and tested end to end." },
      { step: "05", title: "Ongoing", description: "New templates whenever you need them." },
    ],
    engagement: [
      { name: "DLT registration", description: "Entity, sender IDs and templates registered for you. Operator fees and SMS credits are paid by you." },
      { name: "SMS integration", description: "OTP and alert messages built into your website or app." },
      { name: "Template support", description: "New and updated templates as your messages change." },
    ],
    projects: [],
    faqs: [
      { question: "What is DLT?", answer: "DLT is the registration system set up under TRAI rules: businesses sending SMS in India register themselves, their sender IDs and their message templates. Messages that do not match a registered template are blocked." },
      { question: "How long does DLT registration take?", answer: "Entity approval usually takes a few working days; templates are often approved within a day or two." },
      { question: "Which documents are needed?", answer: "Usually company identity and registration documents and an authorisation letter. We send you the exact list for your business type." },
      { question: "Why are our SMS failing after registration?", answer: "Usually a template mismatch, an unregistered sender ID or a link that is not whitelisted. We find and fix the cause." },
    ],
    related: ["domain-hosting-email", "mobile-app-development", "web-development"],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

// Redirects for old service URLs live in next.config.ts.
