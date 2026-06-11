import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { FAQ } from "@/lib/db/models";
import { parsePagination, sendSuccess, toPlain } from "@/lib/api/http";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const defaultFAQs = [
  {
    question: "What services does Tech Field Solution offer?",
    answer: "We offer a comprehensive range of digital services including custom software development, web and mobile application development, UI/UX design, cloud solutions, cybersecurity consulting, and ongoing technical support. Our team specializes in creating tailored solutions that align with your business goals.",
    order: 1,
    isActive: true
  },
  {
    question: "How long does a typical project take to complete?",
    answer: "Project timelines vary based on scope and complexity. A simple website might take 4-6 weeks, while complex enterprise applications can take 3-6 months or more. During our discovery phase, we provide detailed timelines and milestones to keep you informed every step of the way.",
    order: 2,
    isActive: true
  },
  {
    question: "What technologies do you specialize in?",
    answer: "Our expertise spans modern technologies including React, Next.js, Node.js, Python, TypeScript, AWS, Azure, and various databases. We continuously update our skills to leverage the latest tools and frameworks that best serve your project needs.",
    order: 3,
    isActive: true
  },
  {
    question: "Do you provide ongoing support and maintenance?",
    answer: "Absolutely! We offer 24/7 support and maintenance packages to ensure your solutions run smoothly. This includes bug fixes, security updates, performance optimization, and feature enhancements as your business grows.",
    order: 4,
    isActive: true
  },
  {
    question: "How do you ensure project quality and security?",
    answer: "We follow industry best practices including code reviews, automated testing, and CI/CD pipelines. For security, we implement encryption, regular audits, and compliance with standards like GDPR and SOC 2 where applicable.",
    order: 5,
    isActive: true
  }
];

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    // Auto-seed if empty
    const count = await FAQ.countDocuments();
    if (count === 0) {
      await FAQ.insertMany(defaultFAQs);
    }

    const { page, limit, skip } = parsePagination(new URL(request.url));
    const filter = { isActive: true };

    const [items, total] = await Promise.all([
      FAQ.find(filter).sort({ order: 1, createdAt: 1 }).skip(skip).limit(limit).lean(),
      FAQ.countDocuments(filter),
    ]);

    return sendSuccess(
      {
        items: toPlain(items),
        pagination: {
          page,
          limit,
          total,
          pages: Math.max(1, Math.ceil(total / limit)),
        },
      },
      "FAQs loaded"
    );
  } catch {
    return sendSuccess(
      {
        items: defaultFAQs.map((faq, i) => ({ ...faq, _id: `temp-id-${i}` })),
        pagination: {
          page: 1,
          limit: 20,
          total: defaultFAQs.length,
          pages: 1,
        },
      },
      "FAQs loaded from static fallback"
    );
  }
}
