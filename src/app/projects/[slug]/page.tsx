import { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectDetailClient from "./ProjectDetailClient";

// ===========================================
// Projects Data (detailed version)
// ===========================================

const projectsData = {
  "ecommerce-platform": {
    slug: "ecommerce-platform",
    title: "E-Commerce Platform",
    category: "Web Development",
    client: "FashionHub",
    year: "2024",
    duration: "6 months",
    heroImage: "/images/projects/project-1.webp",
    overview: "A comprehensive e-commerce platform built for a leading fashion retailer, featuring real-time inventory management, AI-powered product recommendations, and seamless checkout experience.",
    challenge: "FashionHub needed to replace their legacy e-commerce system with a modern, scalable platform that could handle high traffic during sales events while providing personalized shopping experiences to their customers.",
    solution: "We developed a headless e-commerce architecture using Next.js for the frontend and Node.js for the backend. The platform integrates with their existing ERP system and uses machine learning for product recommendations.",
    results: [
      { metric: "250%", label: "Increase in Sales" },
      { metric: "40%", label: "Faster Page Load" },
      { metric: "60%", label: "Higher Conversion" },
      { metric: "99.9%", label: "Uptime" },
    ],
    technologies: ["Next.js", "Node.js", "MongoDB", "Stripe", "Redis", "AWS", "Elasticsearch"],
    features: [
      "Real-time inventory synchronization",
      "AI-powered product recommendations",
      "Multi-currency and multi-language support",
      "Advanced search with filters",
      "Wishlist and cart persistence",
      "Social login integration",
    ],
    liveUrl: "https://example.com/ecommerce",
    testimonial: {
      quote: "Tech Field Solution transformed our online presence. The new platform has exceeded all our expectations in terms of performance and user experience.",
      author: "Sarah Johnson",
      role: "CEO, FashionHub",
    },
    gallery: [
      "/images/projects/project-1.webp",
      "/images/projects/project-2.webp",
      "/images/projects/project-3.webp",
    ],
  },
  "healthcare-app": {
    slug: "healthcare-app",
    title: "Healthcare Mobile App",
    category: "Mobile Development",
    client: "MediCare Plus",
    year: "2024",
    duration: "8 months",
    heroImage: "/images/projects/project-2.webp",
    overview: "A comprehensive healthcare application that connects patients with healthcare providers, enabling telemedicine consultations, appointment scheduling, and health monitoring.",
    challenge: "MediCare Plus wanted to modernize healthcare delivery by creating a patient-centric mobile app that would reduce wait times, enable remote consultations, and help patients manage their health more effectively.",
    solution: "We built a cross-platform mobile application using React Native with integrated video calling, health data tracking using device APIs, and a secure backend for managing patient records in compliance with healthcare regulations.",
    results: [
      { metric: "100K+", label: "Active Users" },
      { metric: "50%", label: "Reduced Wait Times" },
      { metric: "4.8", label: "App Store Rating" },
      { metric: "30%", label: "Cost Savings" },
    ],
    technologies: ["React Native", "Firebase", "HealthKit", "Google Fit", "WebRTC", "Node.js", "PostgreSQL"],
    features: [
      "Video telemedicine consultations",
      "Appointment booking and reminders",
      "Prescription management",
      "Health metrics tracking",
      "Secure messaging with doctors",
      "Insurance claim processing",
    ],
    liveUrl: "https://example.com/healthcare-app",
    testimonial: {
      quote: "The app has revolutionized how we interact with patients. It's intuitive, secure, and has significantly improved patient satisfaction.",
      author: "Dr. Michael Chen",
      role: "Medical Director, MediCare Plus",
    },
    gallery: [
      "/images/projects/project-2.webp",
      "/images/projects/project-3.webp",
      "/images/projects/project-4.webp",
    ],
  },
  "ai-analytics": {
    slug: "ai-analytics",
    title: "AI Analytics Dashboard",
    category: "AI & Machine Learning",
    client: "DataDrive Inc",
    year: "2023",
    duration: "5 months",
    heroImage: "/images/projects/project-3.webp",
    overview: "An intelligent analytics platform that uses machine learning to provide predictive insights, automated reporting, and natural language querying of business data.",
    challenge: "DataDrive needed a way to make their vast amounts of data accessible to non-technical users while providing accurate predictions and actionable insights for strategic decision-making.",
    solution: "We developed an AI-powered analytics platform with custom ML models for forecasting, natural language processing for conversational data queries, and automated report generation.",
    results: [
      { metric: "85%", label: "Prediction Accuracy" },
      { metric: "10x", label: "Faster Insights" },
      { metric: "70%", label: "Time Saved" },
      { metric: "200+", label: "Daily Users" },
    ],
    technologies: ["Python", "TensorFlow", "React", "D3.js", "FastAPI", "AWS SageMaker", "PostgreSQL"],
    features: [
      "Natural language data queries",
      "Predictive analytics models",
      "Automated report generation",
      "Custom dashboard builder",
      "Real-time data streaming",
      "Anomaly detection alerts",
    ],
    liveUrl: "https://example.com/ai-analytics",
    testimonial: {
      quote: "The AI analytics platform has transformed how we make decisions. We can now get insights in seconds that used to take days.",
      author: "James Wilson",
      role: "VP of Analytics, DataDrive Inc",
    },
    gallery: [
      "/images/projects/project-3.webp",
      "/images/projects/project-1.webp",
      "/images/projects/project-2.webp",
    ],
  },
  "fintech-solution": {
    slug: "fintech-solution",
    title: "FinTech Solution",
    category: "Cloud Solutions",
    client: "PaySecure",
    year: "2023",
    duration: "10 months",
    heroImage: "/images/projects/project-4.webp",
    overview: "A secure, scalable financial technology platform for real-time transaction processing, fraud detection, and regulatory compliance automation.",
    challenge: "PaySecure needed a robust platform that could process millions of transactions daily while maintaining PCI compliance and detecting fraudulent activities in real-time.",
    solution: "We architected a cloud-native solution on AWS using microservices, implementing real-time fraud detection using ML, and ensuring compliance with financial regulations through automated monitoring.",
    results: [
      { metric: "1M+", label: "Daily Transactions" },
      { metric: "99.99%", label: "Uptime" },
      { metric: "90%", label: "Fraud Reduction" },
      { metric: "<50ms", label: "Response Time" },
    ],
    technologies: ["AWS", "Kubernetes", "Node.js", "PostgreSQL", "Redis", "Kafka", "Python"],
    features: [
      "Real-time transaction processing",
      "ML-powered fraud detection",
      "PCI DSS compliance automation",
      "Multi-currency support",
      "API gateway for partners",
      "Comprehensive audit logging",
    ],
    liveUrl: "https://example.com/fintech",
    testimonial: {
      quote: "The platform has been rock-solid since launch. The fraud detection alone has saved us millions.",
      author: "Robert Martinez",
      role: "CTO, PaySecure",
    },
    gallery: [
      "/images/projects/project-4.webp",
      "/images/projects/project-1.webp",
      "/images/projects/project-3.webp",
    ],
  },
  "restaurant-ordering": {
    slug: "restaurant-ordering",
    title: "Restaurant Ordering System",
    category: "Mobile Development",
    client: "FoodieApp",
    year: "2024",
    duration: "4 months",
    heroImage: "/images/projects/project-1.webp",
    overview: "A cross-platform mobile application for restaurant ordering, table reservations, loyalty rewards, and contactless payment.",
    challenge: "FoodieApp wanted to create a seamless dining experience from discovery to payment, reducing wait times and increasing customer engagement for their partner restaurants.",
    solution: "We built a Flutter-based app with real-time order tracking, integrated payment processing, and a loyalty program that increases customer retention.",
    results: [
      { metric: "500K+", label: "Downloads" },
      { metric: "35%", label: "Avg Order Increase" },
      { metric: "4.7", label: "App Rating" },
      { metric: "45%", label: "Return Customers" },
    ],
    technologies: ["Flutter", "Firebase", "Stripe", "Node.js", "MongoDB", "Google Maps API"],
    features: [
      "Restaurant discovery with reviews",
      "Real-time order tracking",
      "Table reservation system",
      "Loyalty rewards program",
      "Contactless QR payments",
      "Push notifications",
    ],
    liveUrl: "https://example.com/restaurant-app",
    testimonial: {
      quote: "The app has become essential for our restaurant partners. Customer engagement has never been higher.",
      author: "Lisa Chang",
      role: "Founder, FoodieApp",
    },
    gallery: [
      "/images/projects/project-1.webp",
      "/images/projects/project-2.webp",
      "/images/projects/project-4.webp",
    ],
  },
  "real-estate-portal": {
    slug: "real-estate-portal",
    title: "Real Estate Portal",
    category: "Web Development",
    client: "PropSearch",
    year: "2023",
    duration: "7 months",
    heroImage: "/images/projects/project-2.webp",
    overview: "A comprehensive property listing platform with virtual tours, mortgage calculator, and AI-powered property matching.",
    challenge: "PropSearch needed a modern platform to compete with established real estate portals, focusing on immersive property viewing and intelligent matching.",
    solution: "We developed a Next.js platform with 3D virtual tours, AI-based property recommendations, and tools for buyers, sellers, and agents.",
    results: [
      { metric: "300%", label: "Traffic Increase" },
      { metric: "50K+", label: "Active Listings" },
      { metric: "2M+", label: "Monthly Visitors" },
      { metric: "25%", label: "Faster Sales" },
    ],
    technologies: ["Next.js", "Prisma", "PostgreSQL", "Three.js", "AWS", "Elasticsearch"],
    features: [
      "3D virtual property tours",
      "AI property matching",
      "Mortgage calculator",
      "Agent dashboard",
      "Saved searches and alerts",
      "Neighborhood insights",
    ],
    liveUrl: "https://example.com/real-estate",
    testimonial: {
      quote: "The virtual tours alone have been a game-changer. Buyers can explore properties in detail before visiting.",
      author: "David Park",
      role: "CEO, PropSearch",
    },
    gallery: [
      "/images/projects/project-2.webp",
      "/images/projects/project-3.webp",
      "/images/projects/project-1.webp",
    ],
  },
  "supply-chain-ai": {
    slug: "supply-chain-ai",
    title: "Supply Chain AI",
    category: "AI & Machine Learning",
    client: "LogiTech Solutions",
    year: "2024",
    duration: "6 months",
    heroImage: "/images/projects/project-3.webp",
    overview: "An AI-powered supply chain optimization system with demand forecasting, inventory management, and route optimization.",
    challenge: "LogiTech needed to reduce inventory costs while improving delivery times and preventing stockouts across their global supply chain.",
    solution: "We implemented ML models for demand forecasting, developed optimization algorithms for inventory and routing, and created a real-time monitoring dashboard.",
    results: [
      { metric: "30%", label: "Cost Reduction" },
      { metric: "95%", label: "Forecast Accuracy" },
      { metric: "20%", label: "Faster Delivery" },
      { metric: "40%", label: "Less Stockouts" },
    ],
    technologies: ["Python", "PyTorch", "FastAPI", "AWS", "PostgreSQL", "Apache Airflow"],
    features: [
      "Demand forecasting",
      "Inventory optimization",
      "Route optimization",
      "Supplier performance tracking",
      "Real-time monitoring",
      "Automated reordering",
    ],
    liveUrl: "https://example.com/supply-chain",
    testimonial: {
      quote: "The AI system has optimized our entire supply chain. We're saving millions annually while improving service levels.",
      author: "Jennifer Adams",
      role: "COO, LogiTech Solutions",
    },
    gallery: [
      "/images/projects/project-3.webp",
      "/images/projects/project-4.webp",
      "/images/projects/project-2.webp",
    ],
  },
  "banking-app-redesign": {
    slug: "banking-app-redesign",
    title: "Banking App Redesign",
    category: "UI/UX Design",
    client: "SecureBank",
    year: "2024",
    duration: "3 months",
    heroImage: "/images/projects/project-4.webp",
    overview: "Complete redesign of a banking app with improved UX, accessibility, and modern design system implementation.",
    challenge: "SecureBank's app had poor user satisfaction scores due to complex navigation and outdated design, leading to customer attrition.",
    solution: "We conducted extensive user research, created a new design system, and redesigned the entire app with a focus on simplicity and accessibility.",
    results: [
      { metric: "85%", label: "User Satisfaction" },
      { metric: "60%", label: "Fewer Support Calls" },
      { metric: "40%", label: "More Engagement" },
      { metric: "AAA", label: "Accessibility" },
    ],
    technologies: ["Figma", "Principle", "Storybook", "React Native", "Design System"],
    features: [
      "Simplified navigation",
      "Biometric authentication",
      "Quick actions dashboard",
      "Spending insights",
      "Accessible design",
      "Dark mode support",
    ],
    liveUrl: "https://example.com/banking-app",
    testimonial: {
      quote: "The redesign has completely transformed our app. Customer feedback has been overwhelmingly positive.",
      author: "Amanda Foster",
      role: "Head of Digital, SecureBank",
    },
    gallery: [
      "/images/projects/project-4.webp",
      "/images/projects/project-1.webp",
      "/images/projects/project-2.webp",
    ],
  },
};

// ===========================================
// Types
// ===========================================

type ProjectSlug = keyof typeof projectsData;

// Strip MongoDB ObjectIds and convert to plain serializable objects
function toPlainObject<T>(value: T): T {
  return JSON.parse(JSON.stringify(value));
}

async function getProjectData(slug: string) {
  const fallback = projectsData[slug as ProjectSlug];

  try {
    const { connectDB } = await import("@/lib/db/connect");
    const { Project } = await import("@/lib/db/models");

    await connectDB();
    const projectDoc = await Project.findOne({ slug, isActive: true }).lean();

    if (!projectDoc) {
      return fallback || null;
    }

    // Convert to plain object first to strip MongoDB ObjectIds
    const project = toPlainObject(projectDoc) as unknown as {
      slug: string;
      title: string;
      category?: string;
      client?: string;
      year?: string;
      duration?: string;
      coverImage?: string;
      overview?: string;
      description?: string;
      shortDescription?: string;
      challenge?: string;
      solution?: string;
      results?: string | Array<{ metric: string; label: string }>;
      technologies?: string[];
      images?: string[];
      liveUrl?: string;
      createdAt?: string;
      details?: {
        features?: string[];
        gallery?: string[];
        testimonial?: { quote: string; author: string; role: string } | null;
        resultsMetrics?: Array<{ metric: string; label: string; _id?: string }>;
      };
    };

    // Strip _id from resultsMetrics array items
    const cleanedMetrics = Array.isArray(project.details?.resultsMetrics)
      ? project.details.resultsMetrics.map((m) => ({ metric: m.metric, label: m.label }))
      : [];

    return {
      slug: project.slug,
      title: project.title,
      category: project.category || "Web Development",
      client: project.client || "",
      year: project.year || (project.createdAt ? new Date(project.createdAt).getFullYear().toString() : ""),
      duration: project.duration || "",
      heroImage: project.coverImage || "/images/projects/project-1.webp",
      overview: project.overview || project.description || project.shortDescription || "",
      challenge: project.challenge || "",
      solution: project.solution || "",
      results: cleanedMetrics.length > 0
        ? cleanedMetrics
        : Array.isArray(project.results)
          ? project.results
          : [],
      technologies: project.technologies || [],
      features: project.details?.features || [],
      liveUrl: project.liveUrl || "",
      testimonial: project.details?.testimonial || { quote: "", author: "", role: "" },
      gallery: project.details?.gallery || project.images || [],
    };
  } catch {
    return fallback || null;
  }
}

// ===========================================
// Generate Static Params
// ===========================================

export async function generateStaticParams() {
  // Avoid static pre-rendering during build; pages render on-demand.
  return [] as Array<{ slug: string }>;
}

// ===========================================
// Generate Metadata
// ===========================================

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectData(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.overview,
    alternates: {
      canonical: `https://www.techfieldsolution.com/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | Tech Field Solution`,
      description: project.overview,
      type: "website",
      images: [project.heroImage],
    },
  };
}

// ===========================================
// Page Component
// ===========================================

export default async function ProjectDetailPage({
  params
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params;
  const project = await getProjectData(slug);

  if (!project) {
    notFound();
  }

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
        "name": "Projects",
        "item": "https://www.techfieldsolution.com/projects"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": project.title,
        "item": `https://www.techfieldsolution.com/projects/${slug}`
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ProjectDetailClient project={project} />
    </>
  );
}
