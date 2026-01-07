"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Calendar, User, ArrowRight, Clock, Tag } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { AnimatedButton } from "@/components/ui/animated-button";
import { Card, CardImage } from "@/components/ui/card";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// ===========================================
// Blog Posts Data
// ===========================================

const categories = [
  { value: "all", label: "All Posts" },
  { value: "technology", label: "Technology" },
  { value: "development", label: "Development" },
  { value: "design", label: "Design" },
  { value: "business", label: "Business" },
  { value: "ai", label: "AI & ML" },
];

const blogPosts = [
  {
    slug: "cloud-migration-guide",
    title: "How to Successfully Migrate Your Business to the Cloud",
    excerpt: "A comprehensive guide to planning and executing a successful cloud migration strategy for your business, covering key considerations and best practices.",
    image: "/images/hero/hero-bg-1.webp",
    category: "technology",
    categoryLabel: "Technology",
    author: "Sarah Johnson",
    authorImage: "/images/team/member-1.webp",
    date: "Jan 5, 2025",
    readTime: "8 min read",
    featured: true,
  },
  {
    slug: "ai-business-automation",
    title: "Leveraging AI for Business Process Automation",
    excerpt: "Discover how artificial intelligence is transforming business operations through intelligent automation and machine learning solutions.",
    image: "/images/projects/project-2.webp",
    category: "ai",
    categoryLabel: "AI & ML",
    author: "Michael Chen",
    authorImage: "/images/team/member-2.webp",
    date: "Jan 3, 2025",
    readTime: "6 min read",
    featured: true,
  },
  {
    slug: "react-best-practices-2025",
    title: "React Best Practices for 2025: What's Changed",
    excerpt: "Stay up-to-date with the latest React patterns, hooks, and performance optimization techniques for modern web development.",
    image: "/images/projects/project-3.webp",
    category: "development",
    categoryLabel: "Development",
    author: "Emily Davis",
    authorImage: "/images/team/member-3.webp",
    date: "Dec 28, 2024",
    readTime: "10 min read",
    featured: false,
  },
  {
    slug: "ux-design-trends",
    title: "Top UX Design Trends Shaping Digital Experiences",
    excerpt: "Explore the latest UX design trends that are creating more intuitive, accessible, and engaging user experiences.",
    image: "/images/projects/project-4.webp",
    category: "design",
    categoryLabel: "Design",
    author: "Alex Thompson",
    authorImage: "/images/team/member-4.webp",
    date: "Dec 22, 2024",
    readTime: "7 min read",
    featured: false,
  },
  {
    slug: "digital-transformation-strategy",
    title: "Building a Successful Digital Transformation Strategy",
    excerpt: "Learn how to create and implement a digital transformation roadmap that drives business growth and innovation.",
    image: "/images/projects/project-1.webp",
    category: "business",
    categoryLabel: "Business",
    author: "Robert Martinez",
    authorImage: "/images/team/member-1.webp",
    date: "Dec 18, 2024",
    readTime: "9 min read",
    featured: false,
  },
  {
    slug: "cybersecurity-best-practices",
    title: "Essential Cybersecurity Practices for Modern Businesses",
    excerpt: "Protect your digital assets with these essential security practices and strategies for preventing cyber threats.",
    image: "/images/projects/project-2.webp",
    category: "technology",
    categoryLabel: "Technology",
    author: "Lisa Chang",
    authorImage: "/images/team/member-2.webp",
    date: "Dec 15, 2024",
    readTime: "8 min read",
    featured: false,
  },
  {
    slug: "mobile-app-development-guide",
    title: "The Complete Guide to Mobile App Development in 2025",
    excerpt: "Everything you need to know about building successful mobile applications, from planning to deployment.",
    image: "/images/projects/project-3.webp",
    category: "development",
    categoryLabel: "Development",
    author: "James Wilson",
    authorImage: "/images/team/member-3.webp",
    date: "Dec 10, 2024",
    readTime: "12 min read",
    featured: false,
  },
  {
    slug: "machine-learning-applications",
    title: "Real-World Machine Learning Applications for Business",
    excerpt: "Discover practical ML applications that are solving real business problems and creating competitive advantages.",
    image: "/images/projects/project-4.webp",
    category: "ai",
    categoryLabel: "AI & ML",
    author: "Jennifer Adams",
    authorImage: "/images/team/member-4.webp",
    date: "Dec 5, 2024",
    readTime: "7 min read",
    featured: false,
  },
];

// ===========================================
// Animation Hook
// ===========================================

function useScrollAnimation() {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.7"],
  });
  
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [60, 0]);
  
  return { ref, opacity, y, prefersReducedMotion };
}

// ===========================================
// Hero Section
// ===========================================

function BlogHero() {
  const prefersReducedMotion = useReducedMotion();
  
  return (
    <Section background="default" spacing="lg" className="pt-32 md:pt-40">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReducedMotion ? 0.1 : 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="text-center max-w-3xl mx-auto"
      >
        <span className="text-gold text-sm font-medium tracking-wider uppercase mb-4 block">
          // Our Blog
        </span>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-tight mb-6">
          Latest Insights &{" "}
          <span className="text-accent">News</span>
        </h1>
        <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
          Stay updated with the latest trends, insights, and best practices in 
          technology, development, and digital transformation.
        </p>
      </motion.div>
    </Section>
  );
}

// ===========================================
// Featured Post Section
// ===========================================

function FeaturedPost() {
  const { ref, opacity, y, prefersReducedMotion } = useScrollAnimation();
  const featuredPost = blogPosts.find((post) => post.featured);
  
  if (!featuredPost) return null;

  return (
    <Section background="secondary" spacing="md">
      <motion.div
        ref={ref}
        style={prefersReducedMotion ? {} : { opacity, y }}
      >
        <Link href={`/blog/${featuredPost.slug}`} className="block">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 bg-card-dark border border-white/5 rounded-2xl overflow-hidden group">
            {/* Image */}
            <div className="relative aspect-[16/10] lg:aspect-auto overflow-hidden">
              <Image
                src={featuredPost.image}
                alt={featuredPost.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1.5 bg-gold text-background text-xs font-semibold rounded-full uppercase tracking-wider">
                  Featured
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 lg:p-10 flex flex-col justify-center">
              <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-sm font-medium rounded-full w-fit mb-4">
                {featuredPost.categoryLabel}
              </span>
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-4 group-hover:text-accent transition-colors">
                {featuredPost.title}
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {featuredPost.excerpt}
              </p>
              
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {featuredPost.date}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {featuredPost.readTime}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                  <User className="w-5 h-5 text-accent" />
                </div>
                <span className="text-foreground font-medium">{featuredPost.author}</span>
              </div>
            </div>
          </div>
        </Link>
      </motion.div>
    </Section>
  );
}

// ===========================================
// Filter Section
// ===========================================

function FilterSection({ 
  activeFilter, 
  onFilterChange 
}: { 
  activeFilter: string; 
  onFilterChange: (filter: string) => void;
}) {
  return (
    <Section background="default" spacing="sm" className="py-6 md:py-8">
      <div className="flex flex-wrap justify-center gap-3">
        {categories.map((category) => (
          <button
            key={category.value}
            onClick={() => onFilterChange(category.value)}
            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
              activeFilter === category.value
                ? "bg-accent text-background"
                : "bg-card-dark border border-white/10 text-muted-foreground hover:border-accent/50 hover:text-foreground"
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>
    </Section>
  );
}

// ===========================================
// Blog Card Component
// ===========================================

interface BlogCardProps {
  post: typeof blogPosts[0];
  index: number;
}

function BlogCard({ post, index }: BlogCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "start 0.7"],
  });
  
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [60, 0]);

  return (
    <motion.div
      ref={cardRef}
      style={prefersReducedMotion ? {} : { opacity, y }}
    >
      <Link href={`/blog/${post.slug}`} className="block h-full">
        <Card
          variant="interactive"
          padding="none"
          className="overflow-hidden h-full flex flex-col group"
        >
          {/* Image */}
          <CardImage aspectRatio="video" className="relative overflow-hidden">
            <Image
              src={post.image}
              alt={post.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1.5 bg-background/80 backdrop-blur-sm text-accent text-xs font-medium rounded-full">
                {post.categoryLabel}
              </span>
            </div>
          </CardImage>

          {/* Content */}
          <div className="p-5 md:p-6 flex flex-col flex-1">
            <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground mb-3 group-hover:text-accent transition-colors line-clamp-2">
              {post.title}
            </h3>

            <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1 line-clamp-2">
              {post.excerpt}
            </p>

            <div className="flex items-center justify-between text-sm text-muted-foreground pt-4 border-t border-white/5">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                  <User className="w-4 h-4 text-accent" />
                </div>
                <span>{post.author}</span>
              </div>
              <span>{post.date}</span>
            </div>
          </div>
        </Card>
      </Link>
    </motion.div>
  );
}

// ===========================================
// Blog Grid
// ===========================================

function BlogGrid({ filter }: { filter: string }) {
  const nonFeaturedPosts = blogPosts.filter((post) => !post.featured);
  const filteredPosts = filter === "all" 
    ? nonFeaturedPosts 
    : nonFeaturedPosts.filter((post) => post.category === filter);

  return (
    <Section background="default" spacing="lg">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {filteredPosts.map((post, index) => (
          <BlogCard key={post.slug} post={post} index={index} />
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <div className="text-center py-16">
          <p className="text-muted-foreground text-lg">No posts found in this category.</p>
        </div>
      )}
    </Section>
  );
}

// ===========================================
// Newsletter Section
// ===========================================

function NewsletterSection() {
  const { ref, opacity, y, prefersReducedMotion } = useScrollAnimation();
  const [email, setEmail] = useState("");
  
  return (
    <Section background="secondary" spacing="lg">
      <motion.div
        ref={ref}
        style={prefersReducedMotion ? {} : { opacity, y }}
        className="max-w-2xl mx-auto text-center"
      >
        <span className="text-gold text-sm font-medium tracking-wider uppercase mb-4 block">
          // Stay Updated
        </span>
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
          Subscribe to Our <span className="text-accent">Newsletter</span>
        </h2>
        <p className="text-muted-foreground mb-8">
          Get the latest insights, tutorials, and news delivered straight to your inbox.
        </p>
        
        <form className="flex flex-col sm:flex-row gap-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="flex-1 px-5 py-3.5 bg-background border border-white/10 rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors"
          />
          <button
            type="submit"
            className="px-8 py-3.5 bg-accent hover:bg-accent/90 text-background font-semibold rounded-lg transition-colors"
          >
            Subscribe
          </button>
        </form>
      </motion.div>
    </Section>
  );
}

// ===========================================
// Main Blog Page
// ===========================================

export default function BlogPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  return (
    <main>
      <BlogHero />
      <FeaturedPost />
      <FilterSection activeFilter={activeFilter} onFilterChange={setActiveFilter} />
      <BlogGrid filter={activeFilter} />
      <NewsletterSection />
    </main>
  );
}

// Export blog posts for use in other components
export { blogPosts };
