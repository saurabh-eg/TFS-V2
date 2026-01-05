"use client";

import { motion, useInView, type Variants } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { ArrowUpRight, Calendar, User } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// ===========================================
// Blog Posts Data
// ===========================================

const blogPosts = [
    {
        id: 1,
        title: "The Future of AI in Business: Trends to Watch in 2025",
        excerpt:
            "Discover how artificial intelligence is reshaping industries and what your business needs to know to stay competitive.",
        image: "/images/blog/ai-business.jpg",
        category: "Technology",
        author: "Tech Field Team",
        date: "Jan 5, 2025",
        slug: "/blog/ai-business-trends-2025",
    },
    {
        id: 2,
        title: "Building Scalable Web Applications with Next.js",
        excerpt:
            "Learn best practices for creating high-performance, scalable web applications using the latest Next.js features.",
        image: "/images/blog/nextjs-apps.jpg",
        category: "Development",
        author: "Tech Field Team",
        date: "Dec 28, 2024",
        slug: "/blog/scalable-nextjs-applications",
    },
    {
        id: 3,
        title: "Cybersecurity Essentials for Modern Businesses",
        excerpt:
            "Protect your organization with these essential security practices and stay ahead of emerging threats.",
        image: "/images/blog/cybersecurity.jpg",
        category: "Security",
        author: "Tech Field Team",
        date: "Dec 20, 2024",
        slug: "/blog/cybersecurity-essentials",
    },
];

// ===========================================
// Animation Variants
// ===========================================

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.1,
        },
    },
};

const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
};

// ===========================================
// Blog Card Component
// ===========================================

interface BlogCardProps {
    post: (typeof blogPosts)[0];
    prefersReducedMotion: boolean;
}

function BlogCard({ post, prefersReducedMotion }: BlogCardProps) {
    return (
        <motion.article
            variants={prefersReducedMotion ? {} : cardVariants}
            className="group bg-background/50 backdrop-blur-sm rounded-2xl border border-white/5 overflow-hidden hover:border-[var(--color-teal)]/30 transition-colors duration-300"
        >
            {/* Image */}
            <Link href={post.slug} className="block relative aspect-[16/10] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent z-10" />
                <div className="absolute inset-0 bg-[var(--color-teal)]/10 flex items-center justify-center">
                    <span className="text-[var(--color-teal)]/50 text-sm font-medium">
                        {post.category}
                    </span>
                </div>
                {/* Category Badge */}
                <span className="absolute top-4 left-4 z-20 px-3 py-1 bg-[var(--color-teal)] text-background text-xs font-medium rounded-full">
                    {post.category}
                </span>
            </Link>

            {/* Content */}
            <div className="p-6">
                {/* Meta */}
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                    <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        {post.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5" />
                        {post.author}
                    </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-heading font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-[var(--color-teal)] transition-colors duration-300">
                    <Link href={post.slug}>{post.title}</Link>
                </h3>

                {/* Excerpt */}
                <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                    {post.excerpt}
                </p>

                {/* Read More Link */}
                <Link
                    href={post.slug}
                    className="inline-flex items-center gap-1 text-sm font-medium text-[var(--color-teal)] hover:gap-2 transition-all duration-300"
                >
                    Read More
                    <ArrowUpRight className="w-4 h-4" />
                </Link>
            </div>
        </motion.article>
    );
}

// ===========================================
// Blog Section Component
// ===========================================

export function BlogSection() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
    const prefersReducedMotion = useReducedMotion();

    return (
        <Section id="blog" spacing="lg" background="secondary">
            <div ref={sectionRef}>
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{
                        duration: prefersReducedMotion ? 0.1 : 0.6,
                        ease: [0.16, 1, 0.3, 1],
                    }}
                    className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
                >
                    <div>
                        <span className="inline-block text-[var(--color-teal)] text-sm font-medium tracking-wider uppercase mb-4">
              // Latest Insights
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground">
                            News &{" "}
                            <span className="text-[var(--color-teal)]">Articles</span>
                        </h2>
                    </div>

                    <Link
                        href="/blog"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[var(--color-teal)] text-[var(--color-teal)] hover:bg-[var(--color-teal)] hover:text-background transition-all duration-300 font-medium text-sm"
                    >
                        View All Posts
                        <ArrowUpRight className="w-4 h-4" />
                    </Link>
                </motion.div>

                {/* Blog Grid */}
                <motion.div
                    variants={prefersReducedMotion ? {} : containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
                >
                    {blogPosts.map((post) => (
                        <BlogCard
                            key={post.id}
                            post={post}
                            prefersReducedMotion={prefersReducedMotion}
                        />
                    ))}
                </motion.div>
            </div>
        </Section>
    );
}

export default BlogSection;
