"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { 
  Calendar, 
  Clock, 
  ArrowLeft, 
  Share2, 
  Twitter, 
  Linkedin, 
  Facebook, 
  User,
  Tag,
  ArrowRight
} from "lucide-react";
import { Section } from "@/components/layout/Section";
import { AnimatedButton } from "@/components/ui/animated-button";
import { Card, CardImage } from "@/components/ui/card";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import ReactMarkdown from "react-markdown";
import type { BlogPostData } from "./page";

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
// Article Header
// ===========================================

function ArticleHeader({ post }: { post: BlogPostData }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section background="default" spacing="lg" className="pt-32 md:pt-40">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReducedMotion ? 0.1 : 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-4xl mx-auto"
      >
        {/* Back Link */}
        <Link 
          href="/blog"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Blog
        </Link>

        {/* Category */}
        <span className="inline-block px-4 py-1.5 bg-accent/10 text-accent text-sm font-medium rounded-full mb-6">
          {post.categoryLabel}
        </span>

        {/* Title */}
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground leading-tight mb-6">
          {post.title}
        </h1>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-6 text-muted-foreground mb-8">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
              <User className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-foreground font-medium">{post.author}</p>
              <p className="text-sm">{post.authorRole}</p>
            </div>
          </div>
          <span className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            {post.date}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            {post.readTime}
          </span>
        </div>

        {/* Featured Image */}
        <div className="relative aspect-[16/9] rounded-2xl overflow-hidden">
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
          />
        </div>
      </motion.div>
    </Section>
  );
}

// ===========================================
// Article Content
// ===========================================

function ArticleContent({ post }: { post: BlogPostData }) {
  const { ref, opacity, y, prefersReducedMotion } = useScrollAnimation();

  return (
    <Section background="secondary" spacing="lg">
      <motion.div
        ref={ref}
        style={prefersReducedMotion ? {} : { opacity, y }}
        className="max-w-3xl mx-auto"
      >
        <article className="prose prose-lg prose-invert max-w-none 
          prose-headings:font-heading prose-headings:font-bold
          prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-6
          prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-4
          prose-p:text-muted-foreground prose-p:leading-relaxed
          prose-strong:text-foreground prose-strong:font-semibold
          prose-a:text-accent prose-a:no-underline hover:prose-a:underline
          prose-ul:text-muted-foreground prose-ol:text-muted-foreground
          prose-li:marker:text-accent
          prose-code:text-accent prose-code:bg-card-dark prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded
          prose-pre:bg-card-dark prose-pre:border prose-pre:border-white/5
        ">
          <ReactMarkdown>{post.content}</ReactMarkdown>
        </article>

        {/* Tags */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-wrap items-center gap-3">
            <Tag className="w-5 h-5 text-accent" />
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 bg-card-dark border border-white/10 text-sm text-muted-foreground rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Share */}
        <div className="mt-8 pt-8 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <Share2 className="w-5 h-5 text-muted-foreground" />
              <span className="text-muted-foreground">Share this article:</span>
            </div>
            <div className="flex items-center gap-3">
              <button
                className="w-10 h-10 rounded-full bg-card-dark border border-white/10 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-accent/50 transition-all"
                aria-label="Share on Twitter"
              >
                <Twitter className="w-5 h-5" />
              </button>
              <button
                className="w-10 h-10 rounded-full bg-card-dark border border-white/10 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-accent/50 transition-all"
                aria-label="Share on LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </button>
              <button
                className="w-10 h-10 rounded-full bg-card-dark border border-white/10 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-accent/50 transition-all"
                aria-label="Share on Facebook"
              >
                <Facebook className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}

// ===========================================
// Author Section
// ===========================================

function AuthorSection({ post }: { post: BlogPostData }) {
  const { ref, opacity, y, prefersReducedMotion } = useScrollAnimation();

  return (
    <Section background="default" spacing="md">
      <motion.div
        ref={ref}
        style={prefersReducedMotion ? {} : { opacity, y }}
        className="max-w-3xl mx-auto"
      >
        <div className="bg-card-dark border border-white/5 rounded-2xl p-6 md:p-8">
          <div className="flex flex-col sm:flex-row items-start gap-6">
            <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
              <User className="w-10 h-10 text-accent" />
            </div>
            <div>
              <p className="text-sm text-gold font-medium mb-1">Written by</p>
              <h3 className="text-xl font-heading font-bold text-foreground mb-1">
                {post.author}
              </h3>
              <p className="text-accent mb-3">{post.authorRole}</p>
              <p className="text-muted-foreground leading-relaxed">
                {post.authorBio}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}

// ===========================================
// Related Posts Section
// ===========================================

function RelatedPostsSection({ posts }: { posts: BlogPostData[] }) {
  const { ref, opacity, y, prefersReducedMotion } = useScrollAnimation();

  if (posts.length === 0) return null;

  return (
    <Section background="secondary" spacing="lg">
      <motion.div
        ref={ref}
        style={prefersReducedMotion ? {} : { opacity, y }}
      >
        <div className="text-center mb-12">
          <span className="text-gold text-sm font-medium tracking-wider uppercase mb-4 block">
            // Keep Reading
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
            Related <span className="text-accent">Articles</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="block h-full">
              <Card
                variant="interactive"
                padding="none"
                className="overflow-hidden h-full flex flex-col group"
              >
                <CardImage aspectRatio="video" className="relative overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </CardImage>
                <div className="p-5 flex flex-col flex-1">
                  <span className="text-accent text-sm font-medium mb-2">
                    {post.categoryLabel}
                  </span>
                  <h3 className="text-lg font-heading font-semibold text-foreground mb-3 group-hover:text-accent transition-colors line-clamp-2 flex-1">
                    {post.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{post.date}</p>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}

// ===========================================
// CTA Section
// ===========================================

function BlogCTA() {
  const { ref, opacity, y, prefersReducedMotion } = useScrollAnimation();

  return (
    <Section background="default" spacing="lg">
      <motion.div
        ref={ref}
        style={prefersReducedMotion ? {} : { opacity, y }}
        className="text-center max-w-3xl mx-auto"
      >
        <span className="text-gold text-sm font-medium tracking-wider uppercase mb-4 block">
          // Let's Talk
        </span>
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
          Ready to Start Your <span className="text-accent">Project</span>?
        </h2>
        <p className="text-muted-foreground text-lg mb-8">
          Get in touch with our team to discuss how we can help transform your business with technology.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <AnimatedButton
            href="/contact"
            variant="primary"
            icon={<ArrowRight className="w-4 h-4" />}
            iconPosition="right"
          >
            Contact Us
          </AnimatedButton>
          <AnimatedButton href="/services" variant="outline">
            View Services
          </AnimatedButton>
        </div>
      </motion.div>
    </Section>
  );
}

// ===========================================
// Main Component
// ===========================================

interface BlogPostClientProps {
  post: BlogPostData;
  relatedPosts: BlogPostData[];
}

export default function BlogPostClient({ post, relatedPosts }: BlogPostClientProps) {
  return (
    <main>
      <ArticleHeader post={post} />
      <ArticleContent post={post} />
      <AuthorSection post={post} />
      <RelatedPostsSection posts={relatedPosts} />
      <BlogCTA />
    </main>
  );
}
