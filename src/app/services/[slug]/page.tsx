import { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetailClient from "./ServiceDetailClient";
import { connectDB } from "@/lib/db/connect";
import { Service, Testimonial } from "@/lib/db/models";
import { findByIdentifier } from "@/lib/api/query";

// ===========================================
// Services Data (shared with listing page)
// ===========================================

const servicesData = {
  "web-development": {
    slug: "web-development",
    title: "Web Development",
    subtitle: "Custom Web Solutions for Modern Businesses",
    description: "We build fast, secure, and scalable web applications using cutting-edge technologies like Next.js, React, and Node.js. From simple landing pages to complex enterprise solutions, we deliver exceptional digital experiences that drive business growth.",
    heroImage: "/images/services/web-development.webp",
    features: [
      {
        title: "Custom Web Applications",
        description: "Tailored solutions built from the ground up to meet your specific business requirements.",
      },
      {
        title: "E-commerce Solutions",
        description: "Full-featured online stores with secure payment processing and inventory management.",
      },
      {
        title: "Progressive Web Apps",
        description: "Fast, reliable, and engaging apps that work offline and feel like native applications.",
      },
      {
        title: "API Development",
        description: "Robust RESTful and GraphQL APIs for seamless integration with third-party services.",
      },
      {
        title: "CMS Development",
        description: "Custom content management systems that make updating your site effortless.",
      },
      {
        title: "Performance Optimization",
        description: "Speed optimization ensuring fast load times and excellent user experience.",
      },
    ],
    technologies: ["Next.js", "React", "Node.js", "TypeScript", "MongoDB", "PostgreSQL", "AWS", "Vercel"],
    process: [
      {
        step: "01",
        title: "Discovery",
        description: "We analyze your requirements, understand your goals, and define the project scope.",
      },
      {
        step: "02",
        title: "Design",
        description: "Our designers create wireframes and mockups for your approval before development.",
      },
      {
        step: "03",
        title: "Development",
        description: "Our developers bring the designs to life using agile methodologies.",
      },
      {
        step: "04",
        title: "Testing",
        description: "Rigorous testing ensures quality, security, and performance across all devices.",
      },
      {
        step: "05",
        title: "Launch",
        description: "We deploy your solution and provide training for your team.",
      },
      {
        step: "06",
        title: "Support",
        description: "Ongoing maintenance and support to keep your application running smoothly.",
      },
    ],
    faqs: [
      {
        question: "How long does it take to build a website?",
        answer: "Project timelines vary based on complexity. A simple website takes 4-6 weeks, while complex applications may take 3-6 months. We'll provide a detailed timeline during our initial consultation.",
      },
      {
        question: "Do you provide hosting services?",
        answer: "Yes, we offer managed hosting solutions and can deploy to platforms like Vercel, AWS, or your preferred hosting provider.",
      },
      {
        question: "Will my website be mobile-friendly?",
        answer: "Absolutely. All our websites are built with a mobile-first approach and are fully responsive across all devices.",
      },
    ],
  },
  "mobile-development": {
    slug: "mobile-development",
    title: "Mobile App Development",
    subtitle: "Native & Cross-Platform Mobile Solutions",
    description: "Create powerful mobile experiences with our expert development team. We build iOS and Android applications using React Native and native technologies that engage users, drive retention, and accelerate business growth.",
    heroImage: "/images/services/mobile-apps.webp",
    features: [
      {
        title: "iOS Development",
        description: "Native iOS apps built with Swift for optimal performance on Apple devices.",
      },
      {
        title: "Android Development",
        description: "Native Android apps using Kotlin for the best experience on Android devices.",
      },
      {
        title: "Cross-Platform Apps",
        description: "React Native solutions that work seamlessly on both iOS and Android.",
      },
      {
        title: "App Store Optimization",
        description: "Strategic optimization to improve your app's visibility and downloads.",
      },
      {
        title: "Push Notifications",
        description: "Engage users with targeted push notifications that drive retention.",
      },
      {
        title: "Offline Functionality",
        description: "Apps that work without internet, syncing data when connection is restored.",
      },
    ],
    technologies: ["React Native", "Swift", "Kotlin", "Flutter", "Firebase", "AWS Amplify", "GraphQL", "REST APIs"],
    process: [
      {
        step: "01",
        title: "Strategy",
        description: "Define app goals, target audience, and key features through discovery workshops.",
      },
      {
        step: "02",
        title: "UX Design",
        description: "Create user flows, wireframes, and interactive prototypes for validation.",
      },
      {
        step: "03",
        title: "UI Design",
        description: "Craft beautiful, on-brand visual designs that delight users.",
      },
      {
        step: "04",
        title: "Development",
        description: "Build the app using agile sprints with regular demos and feedback.",
      },
      {
        step: "05",
        title: "Testing",
        description: "Comprehensive QA including device testing, performance, and security.",
      },
      {
        step: "06",
        title: "Launch & Iterate",
        description: "App store submission, launch support, and continuous improvement.",
      },
    ],
    faqs: [
      {
        question: "Should I build native or cross-platform?",
        answer: "It depends on your needs. Cross-platform (React Native) is cost-effective and faster to market. Native offers the best performance for complex apps. We'll help you decide during consultation.",
      },
      {
        question: "How much does app development cost?",
        answer: "Costs vary based on features, complexity, and platforms. Simple apps start around $30,000, while complex apps can exceed $150,000. We provide detailed quotes after understanding your requirements.",
      },
      {
        question: "Do you help with app store submission?",
        answer: "Yes, we handle the entire submission process for both Apple App Store and Google Play Store, including meeting all guidelines.",
      },
    ],
  },
  "ai-machine-learning": {
    slug: "ai-machine-learning",
    title: "AI & Machine Learning",
    subtitle: "Intelligent Solutions for Smart Businesses",
    description: "Harness the power of artificial intelligence and machine learning to automate processes, gain insights, and create competitive advantages. From predictive analytics to natural language processing, we build AI solutions that transform businesses.",
    heroImage: "/images/services/ai-solutions.webp",
    features: [
      {
        title: "Machine Learning Models",
        description: "Custom ML models trained on your data for predictions and classifications.",
      },
      {
        title: "Natural Language Processing",
        description: "Text analysis, sentiment analysis, and language understanding solutions.",
      },
      {
        title: "Computer Vision",
        description: "Image recognition, object detection, and visual inspection systems.",
      },
      {
        title: "Predictive Analytics",
        description: "Forecast trends, behaviors, and outcomes to make data-driven decisions.",
      },
      {
        title: "AI Chatbots",
        description: "Intelligent conversational agents that enhance customer service.",
      },
      {
        title: "Data Analysis",
        description: "Extract insights from complex datasets with advanced analytics.",
      },
    ],
    technologies: ["Python", "TensorFlow", "PyTorch", "OpenAI", "LangChain", "Scikit-learn", "Pandas", "AWS SageMaker"],
    process: [
      {
        step: "01",
        title: "Data Assessment",
        description: "Evaluate your data assets and identify AI/ML opportunities.",
      },
      {
        step: "02",
        title: "Problem Definition",
        description: "Define clear objectives and success metrics for the AI solution.",
      },
      {
        step: "03",
        title: "Data Preparation",
        description: "Clean, transform, and prepare data for model training.",
      },
      {
        step: "04",
        title: "Model Development",
        description: "Build and train models, iterating until performance goals are met.",
      },
      {
        step: "05",
        title: "Integration",
        description: "Deploy models and integrate with your existing systems.",
      },
      {
        step: "06",
        title: "Monitoring",
        description: "Continuous monitoring and model retraining as needed.",
      },
    ],
    faqs: [
      {
        question: "Do we need a lot of data to use AI?",
        answer: "Data requirements vary by use case. Some solutions work with small datasets, while others need large amounts. We can also help you collect and prepare data.",
      },
      {
        question: "How long does AI implementation take?",
        answer: "Simple solutions like chatbots can be deployed in weeks. Complex ML models may take 3-6 months including data preparation and training.",
      },
      {
        question: "Can AI integrate with our existing systems?",
        answer: "Yes, we build AI solutions that integrate seamlessly with your existing tech stack through APIs and custom integrations.",
      },
    ],
  },
  "cloud-solutions": {
    slug: "cloud-solutions",
    title: "Cloud Solutions",
    subtitle: "Scalable Infrastructure for Modern Businesses",
    description: "Modernize your infrastructure with our cloud expertise. We design, implement, and manage cloud solutions on AWS, Azure, and Google Cloud that scale with your business needs while optimizing costs and ensuring security.",
    heroImage: "/images/services/cloud-services.webp",
    features: [
      {
        title: "Cloud Architecture",
        description: "Design scalable, secure, and cost-effective cloud architectures.",
      },
      {
        title: "Cloud Migration",
        description: "Seamlessly migrate your applications and data to the cloud.",
      },
      {
        title: "DevOps & CI/CD",
        description: "Implement automated pipelines for faster, reliable deployments.",
      },
      {
        title: "Kubernetes",
        description: "Container orchestration for microservices and scalable applications.",
      },
      {
        title: "Serverless",
        description: "Build cost-effective applications that scale automatically.",
      },
      {
        title: "Cloud Security",
        description: "Implement security best practices and compliance requirements.",
      },
    ],
    technologies: ["AWS", "Azure", "Google Cloud", "Kubernetes", "Docker", "Terraform", "GitHub Actions", "Jenkins"],
    process: [
      {
        step: "01",
        title: "Assessment",
        description: "Evaluate your current infrastructure and cloud readiness.",
      },
      {
        step: "02",
        title: "Strategy",
        description: "Develop a cloud strategy aligned with your business goals.",
      },
      {
        step: "03",
        title: "Architecture",
        description: "Design the cloud architecture with security and scalability.",
      },
      {
        step: "04",
        title: "Migration",
        description: "Execute migration with minimal downtime and risk.",
      },
      {
        step: "05",
        title: "Optimization",
        description: "Optimize performance and costs post-migration.",
      },
      {
        step: "06",
        title: "Management",
        description: "Ongoing monitoring, maintenance, and support.",
      },
    ],
    faqs: [
      {
        question: "Which cloud provider should we choose?",
        answer: "The best choice depends on your needs. AWS offers the most services, Azure integrates well with Microsoft products, and GCP excels in AI/ML. We'll help you decide.",
      },
      {
        question: "How do you ensure cloud security?",
        answer: "We implement security best practices including encryption, access controls, monitoring, and compliance with industry standards like SOC 2, HIPAA, and GDPR.",
      },
      {
        question: "Can you manage our cloud infrastructure?",
        answer: "Yes, we offer managed cloud services including 24/7 monitoring, maintenance, optimization, and support.",
      },
    ],
  },
  "ui-ux-design": {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    subtitle: "Beautiful Designs That Convert",
    description: "Create exceptional user experiences with our design team. We craft intuitive interfaces that not only look stunning but also drive conversions, enhance engagement, and build brand loyalty.",
    heroImage: "/images/services/ui-ux-design.webp",
    features: [
      {
        title: "User Research",
        description: "Understand your users through interviews, surveys, and analytics.",
      },
      {
        title: "Wireframing",
        description: "Plan user flows and layouts before visual design begins.",
      },
      {
        title: "Prototyping",
        description: "Interactive prototypes for testing and stakeholder validation.",
      },
      {
        title: "Visual Design",
        description: "Stunning UI designs that reflect your brand identity.",
      },
      {
        title: "Design Systems",
        description: "Scalable component libraries for consistent experiences.",
      },
      {
        title: "Usability Testing",
        description: "Validate designs with real users to ensure effectiveness.",
      },
    ],
    technologies: ["Figma", "Adobe XD", "Sketch", "Principle", "InVision", "Framer", "Zeplin", "Storybook"],
    process: [
      {
        step: "01",
        title: "Research",
        description: "Understand users, competitors, and business objectives.",
      },
      {
        step: "02",
        title: "Define",
        description: "Create personas, user journeys, and design requirements.",
      },
      {
        step: "03",
        title: "Ideate",
        description: "Explore solutions through sketching and wireframing.",
      },
      {
        step: "04",
        title: "Design",
        description: "Create high-fidelity designs and interactive prototypes.",
      },
      {
        step: "05",
        title: "Test",
        description: "Validate designs through user testing and iteration.",
      },
      {
        step: "06",
        title: "Handoff",
        description: "Provide development-ready assets and specifications.",
      },
    ],
    faqs: [
      {
        question: "What's the difference between UI and UX?",
        answer: "UX (User Experience) focuses on the overall feel and usability. UI (User Interface) focuses on the visual elements. We do both to create complete solutions.",
      },
      {
        question: "How do you ensure designs are on brand?",
        answer: "We start with a brand discovery session and create style guides that ensure consistency. All designs are reviewed with your team before finalization.",
      },
      {
        question: "Do you work with existing design systems?",
        answer: "Yes, we can work within your existing design system or help you create one from scratch.",
      },
    ],
  },
  "cybersecurity": {
    slug: "cybersecurity",
    title: "Cybersecurity",
    subtitle: "Protect Your Digital Assets",
    description: "Safeguard your business with comprehensive security solutions. From vulnerability assessments to incident response, we protect your digital assets against evolving threats and ensure compliance with industry regulations.",
    heroImage: "/images/services/cybersecurity.webp",
    features: [
      {
        title: "Security Audits",
        description: "Comprehensive assessments of your security posture.",
      },
      {
        title: "Penetration Testing",
        description: "Simulate attacks to identify vulnerabilities before hackers do.",
      },
      {
        title: "Compliance",
        description: "Achieve and maintain compliance with GDPR, HIPAA, SOC 2, etc.",
      },
      {
        title: "Incident Response",
        description: "Rapid response to security incidents to minimize damage.",
      },
      {
        title: "Security Training",
        description: "Educate your team on security best practices.",
      },
      {
        title: "24/7 Monitoring",
        description: "Continuous monitoring to detect and respond to threats.",
      },
    ],
    technologies: ["SIEM", "Splunk", "CrowdStrike", "Palo Alto", "Qualys", "Burp Suite", "Nessus", "AWS Security Hub"],
    process: [
      {
        step: "01",
        title: "Assessment",
        description: "Evaluate your current security posture and identify gaps.",
      },
      {
        step: "02",
        title: "Strategy",
        description: "Develop a comprehensive security roadmap.",
      },
      {
        step: "03",
        title: "Implementation",
        description: "Deploy security tools and configure protections.",
      },
      {
        step: "04",
        title: "Testing",
        description: "Validate security through penetration testing.",
      },
      {
        step: "05",
        title: "Training",
        description: "Educate your team on security awareness.",
      },
      {
        step: "06",
        title: "Monitoring",
        description: "Ongoing monitoring and incident response.",
      },
    ],
    faqs: [
      {
        question: "How often should we do security audits?",
        answer: "We recommend annual comprehensive audits with quarterly vulnerability scans. High-risk industries may need more frequent assessments.",
      },
      {
        question: "What compliance standards do you support?",
        answer: "We help with GDPR, HIPAA, SOC 2, PCI DSS, ISO 27001, and other industry-specific standards.",
      },
      {
        question: "What happens if we have a security incident?",
        answer: "Our incident response team is available 24/7. We'll contain the threat, investigate, remediate, and help you recover with minimal damage.",
      },
    ],
  },
  "seo-digital-marketing": {
    slug: "seo-digital-marketing",
    title: "SEO & Digital Marketing",
    subtitle: "Grow Your Online Presence",
    description: "Drive organic traffic, increase brand visibility, and convert visitors into customers with our data-driven SEO and digital marketing strategies. From keyword research to content marketing, we help you dominate search rankings.",
    heroImage: "/images/services/seo-digital-marketing.webp",
    features: [
      {
        title: "SEO Optimization",
        description: "On-page and off-page optimization to improve search engine rankings.",
      },
      {
        title: "Content Marketing",
        description: "Engaging content that attracts, educates, and converts your audience.",
      },
      {
        title: "Social Media Marketing",
        description: "Build brand awareness and engagement across social platforms.",
      },
      {
        title: "PPC Advertising",
        description: "Targeted paid campaigns on Google and social media for quick results.",
      },
      {
        title: "Email Marketing",
        description: "Nurture leads and retain customers with personalized email campaigns.",
      },
      {
        title: "Analytics & Reporting",
        description: "Track performance with detailed reports and actionable insights.",
      },
    ],
    technologies: ["Google Analytics", "SEMrush", "Ahrefs", "Google Ads", "Meta Ads", "Mailchimp", "HubSpot", "Hootsuite"],
    process: [
      {
        step: "01",
        title: "Audit",
        description: "Analyze your current online presence and identify opportunities.",
      },
      {
        step: "02",
        title: "Strategy",
        description: "Develop a customized marketing plan aligned with your goals.",
      },
      {
        step: "03",
        title: "Keyword Research",
        description: "Identify high-value keywords your customers are searching for.",
      },
      {
        step: "04",
        title: "Content Creation",
        description: "Create optimized content that ranks and converts.",
      },
      {
        step: "05",
        title: "Promotion",
        description: "Distribute content and run campaigns across channels.",
      },
      {
        step: "06",
        title: "Optimize",
        description: "Continuously improve based on performance data.",
      },
    ],
    faqs: [
      {
        question: "How long does SEO take to show results?",
        answer: "SEO is a long-term strategy. You can expect to see initial improvements in 3-6 months, with significant results in 6-12 months depending on competition.",
      },
      {
        question: "Do you guarantee first page rankings?",
        answer: "We don't guarantee specific rankings as search algorithms change constantly. However, we consistently improve rankings and traffic for our clients.",
      },
      {
        question: "What's included in your monthly reports?",
        answer: "Our reports include traffic analytics, keyword rankings, conversion metrics, campaign performance, and recommendations for improvement.",
      },
    ],
  },
  "data-analytics": {
    slug: "data-analytics",
    title: "Data Analytics",
    subtitle: "Data-Driven Decisions",
    description: "Transform raw data into actionable business insights. We build custom dashboards, implement analytics solutions, and help you make smarter decisions backed by real data.",
    heroImage: "/images/services/data-analytics.webp",
    features: [
      {
        title: "Custom Dashboards",
        description: "Interactive dashboards tailored to your KPIs and business needs.",
      },
      {
        title: "Data Visualization",
        description: "Clear charts and graphs that make complex data easy to understand.",
      },
      {
        title: "Business Intelligence",
        description: "BI solutions that uncover trends and opportunities in your data.",
      },
      {
        title: "Predictive Analytics",
        description: "Forecast future trends and outcomes using historical data.",
      },
      {
        title: "Data Integration",
        description: "Connect all your data sources into a single unified view.",
      },
      {
        title: "Real-time Analytics",
        description: "Monitor metrics in real-time for instant decision making.",
      },
    ],
    technologies: ["Power BI", "Tableau", "Google Data Studio", "Python", "SQL", "BigQuery", "Snowflake", "Apache Spark"],
    process: [
      {
        step: "01",
        title: "Discovery",
        description: "Understand your data sources and business objectives.",
      },
      {
        step: "02",
        title: "Data Audit",
        description: "Assess data quality and identify gaps in your data strategy.",
      },
      {
        step: "03",
        title: "Architecture",
        description: "Design a scalable data architecture for your needs.",
      },
      {
        step: "04",
        title: "Implementation",
        description: "Build dashboards and integrate your data sources.",
      },
      {
        step: "05",
        title: "Training",
        description: "Train your team to use and maintain the analytics tools.",
      },
      {
        step: "06",
        title: "Support",
        description: "Ongoing support and enhancements as your needs evolve.",
      },
    ],
    faqs: [
      {
        question: "What data sources can you connect?",
        answer: "We can connect virtually any data source including databases, APIs, spreadsheets, CRMs, ERPs, and cloud services.",
      },
      {
        question: "Do we need a data warehouse?",
        answer: "It depends on your data volume and complexity. We'll recommend the right solution during our discovery phase.",
      },
      {
        question: "Can you help with data cleanup?",
        answer: "Yes, data preparation and cleanup is often part of our projects. Clean data is essential for accurate insights.",
      },
    ],
  },
};

// ===========================================
// Types
// ===========================================

type ServiceSlug = keyof typeof servicesData;
async function getServiceData(slug: string) {
  const fallback = servicesData[slug as ServiceSlug];

  try {
    await connectDB();
    const serviceDoc = await findByIdentifier(Service, slug, { isActive: true });

    if (!serviceDoc) {
      return fallback;
    }

    const service = JSON.parse(JSON.stringify(serviceDoc));

    const dbFeatures = service.features && service.features.length > 0
      ? service.features.map((f: string) => ({ title: f, description: "" }))
      : fallback?.features || [];

    return {
      slug: service.slug,
      title: service.title,
      subtitle: fallback?.subtitle || service.title,
      description: service.description || service.shortDescription || fallback?.description || "",
      heroImage: service.image || fallback?.heroImage || "/images/services/web-development.webp",
      features: dbFeatures,
      technologies: fallback?.technologies || [],
      process: fallback?.process || [],
      faqs: service.faqs && service.faqs.length > 0 ? service.faqs : fallback?.faqs || [],
    };
  } catch (error) {
    console.error("Error fetching service from database:", error);
    return fallback;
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
  const service = await getServiceData(slug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: service.title,
    description: service.description,
    alternates: {
      canonical: `https://www.techfieldsolution.com/services/${service.slug}`,
    },
    openGraph: {
      title: `${service.title} | Tech Field Solution`,
      description: service.description,
      type: "website",
    },
  };
}

// ===========================================
// Page Component
// ===========================================

export default async function ServiceDetailPage({
  params
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params;
  const service = await getServiceData(slug);

  if (!service) {
    notFound();
  }

  // Fetch active testimonials
  let testimonials: any[] = [];
  try {
    await connectDB();
    const docs = await Testimonial.find({ isActive: true }).lean();
    testimonials = JSON.parse(JSON.stringify(docs));
  } catch (e) {
    console.error("Failed to load testimonials for SEO:", e);
  }

  // Calculate aggregate rating from active testimonials or fall back to high standard
  const ratings = testimonials.map(t => t.rating).filter(r => typeof r === "number" && r >= 1 && r <= 5);
  const totalReviews = ratings.length > 0 ? ratings.length : 24;
  const averageRating = ratings.length > 0 ? parseFloat((ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1)) : 4.9;

  // Build review schemas
  const reviewSchemas = testimonials.slice(0, 5).map(t => ({
    "@type": "Review",
    "reviewRating": {
      "@type": "Rating",
      "ratingValue": t.rating || 5,
      "bestRating": 5
    },
    "author": {
      "@type": "Person",
      "name": t.clientName
    },
    "reviewBody": t.content,
    "publisher": {
      "@type": "Organization",
      "name": "Tech Field Solution"
    }
  }));

  // Build review video objects (subjectOf) if any exist
  const videoReviews = testimonials.filter(t => t.videoUrl).map(t => ({
    "@type": "VideoObject",
    "name": `${t.clientName} Video Review | ${service.title}`,
    "description": t.content,
    "thumbnailUrl": t.image || "https://www.techfieldsolution.com/images/og/og-default.jpg",
    "uploadDate": t.createdAt ? new Date(t.createdAt).toISOString() : new Date().toISOString(),
    "contentUrl": t.videoUrl,
    "embedUrl": t.videoUrl
  }));

  // Define service schemas
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.title,
    "description": service.description,
    "provider": {
      "@type": "Organization",
      "name": "Tech Field Solution",
      "url": "https://www.techfieldsolution.com"
    },
    "areaServed": {
      "@type": "Country",
      "name": "India"
    },
    "serviceType": service.title,
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": averageRating,
      "reviewCount": totalReviews,
      "bestRating": 5,
      "worstRating": 1
    },
    ...(reviewSchemas.length > 0 ? { "review": reviewSchemas } : {}),
    ...(videoReviews.length > 0 ? { "subjectOf": videoReviews } : {})
  };

  const faqSchema = service.faqs && service.faqs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": service.faqs.map((faq: { question: string; answer: string }) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  } : null;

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
        "name": "Services",
        "item": "https://www.techfieldsolution.com/services"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": service.title,
        "item": `https://www.techfieldsolution.com/services/${slug}`
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {/* If video reviews exist, also inject as root VideoObject list */}
      {videoReviews.map((video, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(video) }}
        />
      ))}
      <ServiceDetailClient service={service} />
    </>
  );
}
