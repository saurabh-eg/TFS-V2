"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { AnimatedButton } from "@/components/ui/animated-button";
import { ArrowRight, Calendar, User } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// ===========================================
// Blog Posts Data
// ===========================================

const blogPosts = [
    {
        id: 1,
        title: "How to Successfully Migrate Your Business to the Cloud",
        excerpt:
            "Managed IT Services provide businesses with proactive technology support, ensuring seamless operations and enhanced security.",
        image: "/images/hero/hero-bg-1.webp",
        category: "Solutions",
        author: "Ellinien Loma",
        date: "Jan 5, 2025",
        slug: "/blog/cloud-migration",
    },
    {
        id: 2,
        title: "Building a Stronger Workforce with IT Training",
        excerpt:
            "Learn best practices for creating high-performance, scalable web applications using the latest technologies.",
        image: "/images/projects/project-1.webp",
        category: "Solutions",
        author: "Ellinien Loma",
        date: "Dec 28, 2024",
        slug: "/blog/it-training",
    },
    {
        id: 3,
        title: "Optimizing Your IT Budget: Tips and Strategies",
        excerpt:
            "Protect your organization with these essential security practices and stay ahead of emerging threats.",
        image: "/images/projects/project-2.webp",
        category: "Solutions",
        author: "Ellinien Loma",
        date: "Dec 20, 2024",
        slug: "/blog/it-budget-optimization",
    },
    {
        id: 4,
        title: "The Top 5 IT Challenges Faced by Growing Businesses",
        excerpt:
            "Discover the common IT obstacles businesses face and how to overcome them effectively.",
        image: "/images/projects/project-3.webp",
        category: "Solutions",
        author: "Ellinien Loma",
        date: "Dec 15, 2024",
        slug: "/blog/it-challenges",
    },
];

// ===========================================
// Featured Blog Card Component (Large - Left Side)
// ===========================================

interface BlogCardProps {
    post: (typeof blogPosts)[0];
    prefersReducedMotion: boolean;
}

function FeaturedBlogCard({ post, prefersReducedMotion }: BlogCardProps) {
    const cardRef = useRef<HTMLElement>(null);
    
    const { scrollYProgress } = useScroll({
        target: cardRef,
        offset: ["start end", "start 0.6"],
    });
    
    const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
    const y = useTransform(scrollYProgress, [0, 1], [80, 0]);

    return (
        <motion.article
            ref={cardRef}
            style={prefersReducedMotion ? {} : { opacity, y }}
            className="group bg-card-dark rounded-2xl overflow-hidden flex flex-col"
        >
            {/* Image */}
            <Link href={post.slug} className="block relative h-70 overflow-hidden">
                <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Category Badge */}
                <span className="absolute top-4 left-4 z-20 px-3 py-1 bg-gold text-background text-xs font-medium rounded-full">
                    {post.category}
                </span>
            </Link>

            {/* Content */}
            <div className="p-6 flex flex-col flex-1">
                {/* Meta */}
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                    <span className="px-3 py-1 bg-gold text-background text-xs font-medium rounded-full">
                        {post.category}
                    </span>
                    <span>By {post.author}</span>
                </div>

                {/* Title */}
                <h3 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-3 group-hover:text-gold transition-colors duration-300">
                    <Link href={post.slug}>{post.title}</Link>
                </h3>

                {/* Excerpt */}
                <p className="text-sm text-muted-foreground line-clamp-2">
                    {post.excerpt}
                </p>
            </div>
        </motion.article>
    );
}

// ===========================================
// Small Blog Card Component (Right Side)
// ===========================================

interface SmallBlogCardProps extends BlogCardProps {
    index: number;
}

function SmallBlogCard({ post, prefersReducedMotion, index }: SmallBlogCardProps) {
    const cardRef = useRef<HTMLElement>(null);
    
    const { scrollYProgress } = useScroll({
        target: cardRef,
        offset: ["start end", "start 0.7"],
    });
    
    const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
    const y = useTransform(scrollYProgress, [0, 1], [60, 0]);

    return (
        <motion.article
            ref={cardRef}
            style={prefersReducedMotion ? {} : { opacity, y }}
            className="group flex gap-5 bg-card-dark rounded-2xl p-5 hover:bg-card-dark/80 transition-colors duration-300"
        >
            {/* Image */}
            <Link href={post.slug} className="block relative w-32 h-28 shrink-0 rounded-xl overflow-hidden">
                <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
            </Link>

            {/* Content */}
            <div className="flex flex-col justify-center">
                {/* Meta */}
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                    <span className="px-2 py-0.5 bg-gold text-background text-xs font-medium rounded-full">
                        {post.category}
                    </span>
                    <span>By {post.author}</span>
                </div>

                {/* Title */}
                <h3 className="text-base font-heading font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-gold transition-colors duration-300">
                    <Link href={post.slug}>{post.title}</Link>
                </h3>

                {/* Read More Link */}
                <Link
                    href={post.slug}
                    className="inline-flex items-center gap-1 text-sm font-medium text-foreground hover:text-gold transition-colors duration-300"
                >
                    Read More
                    <ArrowRight className="w-4 h-4" />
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

    const featuredPost = blogPosts[0];
    const smallPosts = blogPosts.slice(1);

    return (
        <Section id="blog" spacing="md" background="secondary">
            <div ref={sectionRef}>
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{
                        duration: prefersReducedMotion ? 0.1 : 0.6,
                        ease: [0.16, 1, 0.3, 1],
                    }}
                    className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12"
                >
                    <div>
                        <span className="text-gold text-sm font-medium tracking-wider uppercase mb-4 block">
                            // Latest Insights
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground">
                            Read Latest Blog & News.
                        </h2>
                    </div>

                    <div className="hidden md:block">
                        <AnimatedButton href="/blog" size="md">
                            Explore More
                        </AnimatedButton>
                    </div>
                </motion.div>

                {/* Blog Grid - Featured Left, 3 Small Right */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
                    {/* Featured Post - Left */}
                    <FeaturedBlogCard
                        post={featuredPost}
                        prefersReducedMotion={prefersReducedMotion}
                    />

                    {/* Small Posts - Right */}
                    <div className="flex flex-col gap-4">
                        {smallPosts.map((post, index) => (
                            <SmallBlogCard
                                key={post.id}
                                post={post}
                                prefersReducedMotion={prefersReducedMotion}
                                index={index}
                            />
                        ))}
                    </div>
                </div>

                {/* Mobile Button - Shows after content */}
                <div className="md:hidden flex justify-center mt-8">
                    <AnimatedButton href="/blog" size="md">
                        Explore More
                    </AnimatedButton>
                </div>
            </div>
        </Section>
    );
}

export default BlogSection;
