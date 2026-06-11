"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import {
  AboutSection,
  TestimonialsSection,
  CTASection,
  FAQSection,
  StatsSection,
  TextMarquee
} from "@/components/sections";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Section } from "@/components/layout/Section";
import { AnimatedButton } from "@/components/ui/animated-button";
import Image from "next/image";
import { TrendingUp } from "lucide-react";

// ===========================================
// Hero Section (Kept as per user request)
// ===========================================

function AboutHero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section background="default" spacing="lg" className="pt-32 md:pt-40">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.1 : 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-gold text-sm font-medium tracking-wider uppercase mb-4 block">
            Est. 2024
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-tight mb-6">
            Building Digital Solutions That Drive{" "}
            <span className="text-accent">Real Results</span>
          </h1>
          <p className="text-muted-foreground text-lg leading-relaxed mb-6">
            We&apos;re a growing team of developers, designers, and strategists who believe technology should solve real problems, not create new ones.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Since 2024, we&apos;ve been helping businesses modernize their digital presence through clean code, thoughtful design, and practical solutions that actually work.
          </p>
          <div className="flex flex-wrap gap-4">
            <AnimatedButton href="/contact" size="md">
              Work With Us
            </AnimatedButton>
            <AnimatedButton href="/projects" size="md" variant="outline">
              Our Projects
            </AnimatedButton>
          </div>
        </motion.div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: prefersReducedMotion ? 0.1 : 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <div className="relative rounded-2xl overflow-hidden aspect-4/3 border border-white/10">
            <Image
              src="/images/about/about-img-1.webp"
              alt="Tech Field Solution workspace"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>

          {/* Floating Stat Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="absolute -bottom-6 -left-6 bg-background-darker border border-white/10 rounded-xl p-6 shadow-2xl"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-secondary border border-white/10 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-accent" />
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">2 Years</div>
                <div className="text-sm text-muted-foreground">And Growing</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </Section>
  );
}

// ===========================================
// Team Section
// ===========================================

import { Github, Linkedin, Twitter, ExternalLink } from "lucide-react";
import Link from "next/link";

interface TeamMemberData {
  _id: string;
  name: string;
  position: string;
  image: string;
  social?: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    portfolio?: string;
  };
}

function TeamSection() {
  const prefersReducedMotion = useReducedMotion();
  const [teamMembers, setTeamMembers] = useState<TeamMemberData[]>([]);
  const [teamLoading, setTeamLoading] = useState(true);

  useEffect(() => {
    async function fetchTeam() {
      try {
        const res = await fetch("/api/team");
        if (!res.ok) throw new Error("Failed to fetch team");
        const json = await res.json();
        setTeamMembers(json.data?.items ?? []);
      } catch {
        setTeamMembers([]);
      } finally {
        setTeamLoading(false);
      }
    }
    fetchTeam();
  }, []);

  if (teamLoading) {
    return (
      <Section background="default" spacing="lg">
        <div className="text-center mb-12 md:mb-16">
          <span className="text-gold text-sm font-medium tracking-wider uppercase mb-4 block">
            {"// Our Team"}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground">
            Meet the <span className="text-accent">Founders</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="rounded-2xl bg-background-darker aspect-[3/4]" />
              <div className="mt-5 px-1">
                <div className="h-5 w-32 bg-white/10 rounded mb-2" />
                <div className="h-4 w-24 bg-white/5 rounded" />
              </div>
            </div>
          ))}
        </div>
      </Section>
    );
  }

  if (teamMembers.length === 0) return null;

  return (
    <Section background="default" spacing="lg">
      <div className="text-center mb-12 md:mb-16">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-gold text-sm font-medium tracking-wider uppercase mb-4 block"
        >
          {"// Our Team"}
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground"
        >
          Meet the <span className="text-accent">Founders</span>
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {teamMembers.map((member, index) => (
          <motion.div
            key={member._id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: prefersReducedMotion ? 0.1 : 0.6,
              delay: prefersReducedMotion ? 0 : index * 0.15,
            }}
            className="group relative"
          >
            {/* Card */}
            <div className="relative overflow-hidden rounded-2xl bg-background-darker">
              {/* Image Container */}
              <div className="relative aspect-[3/4] overflow-hidden">
                {member.image ? (
                  <Image
                    src={member.image}
                    alt={`${member.name} - ${member.position} at Tech Field Solution`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-top transition-all duration-700 group-hover:scale-110 group-hover:brightness-75"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-[#EB7416]/20 to-[#1a1a1a] flex items-center justify-center">
                    <span className="text-6xl font-heading font-bold text-accent/60">
                      {member.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                    </span>
                  </div>
                )}

                {/* Hover Overlay with Social Icons */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Social Icons - Slide up on hover */}
                <div className="absolute bottom-20 left-0 right-0 flex justify-center gap-3 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                  {member.social?.linkedin && (
                    <Link
                      href={member.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-gold hover:border-gold transition-all duration-300 hover:scale-110"
                    >
                      <Linkedin className="w-4 h-4 text-white" />
                    </Link>
                  )}
                  {member.social?.github && (
                    <Link
                      href={member.social.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-gold hover:border-gold transition-all duration-300 hover:scale-110"
                    >
                      <Github className="w-4 h-4 text-white" />
                    </Link>
                  )}
                  {member.social?.twitter && (
                    <Link
                      href={member.social.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-gold hover:border-gold transition-all duration-300 hover:scale-110"
                    >
                      <Twitter className="w-4 h-4 text-white" />
                    </Link>
                  )}
                  {member.social?.portfolio && (
                    <Link
                      href={member.social.portfolio}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-gold hover:border-gold transition-all duration-300 hover:scale-110"
                    >
                      <ExternalLink className="w-4 h-4 text-white" />
                    </Link>
                  )}
                </div>

                {/* Gold accent line at bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </div>
            </div>

            {/* Name & Role - Outside card */}
            <div className="mt-5 px-1">
              <h3 className="text-xl font-heading font-bold text-foreground group-hover:text-gold transition-colors duration-300">
                {member.name}
              </h3>
              <p className="text-muted-foreground text-sm mt-1">{member.position}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

// ===========================================
// Main About Page
// ===========================================

const servicesList = [
  "Web Development",
  "Mobile Apps",
  "AI Solutions",
  "Cloud Services",
  "UI/UX Design",
  "Cybersecurity",
  "Digital Marketing",
  "E-commerce"
];

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <TextMarquee items={servicesList} speed={25} />
      <AboutSection />
      <TeamSection />
      <StatsSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
    </main>
  );
}

