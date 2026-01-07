"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { 
  Linkedin, 
  Twitter, 
  Github, 
  Mail,
  ArrowRight,
  Users
} from "lucide-react";
import { Section } from "@/components/layout/Section";
import { AnimatedButton } from "@/components/ui/animated-button";
import { Card } from "@/components/ui/card";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// ===========================================
// Team Members Data
// ===========================================

const teamMembers = [
  {
    id: 1,
    name: "David Anderson",
    role: "Founder & CEO",
    image: "/images/team/member-1.webp",
    bio: "Visionary leader with 15+ years in tech innovation. David founded Tech Field Solution to help businesses embrace digital transformation.",
    specialties: ["Strategic Planning", "Business Development", "Digital Transformation"],
    social: {
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
      email: "david@techfieldsolution.com",
    },
  },
  {
    id: 2,
    name: "Sarah Johnson",
    role: "Chief Technology Officer",
    image: "/images/team/member-2.webp",
    bio: "Cloud architecture expert and former Amazon Web Services engineer. Sarah leads our technical strategy and innovation initiatives.",
    specialties: ["Cloud Architecture", "DevOps", "System Design"],
    social: {
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
      github: "https://github.com",
      email: "sarah@techfieldsolution.com",
    },
  },
  {
    id: 3,
    name: "Michael Chen",
    role: "AI/ML Lead Engineer",
    image: "/images/team/member-3.webp",
    bio: "PhD in Machine Learning from MIT. Michael builds AI solutions that drive measurable business outcomes for our clients.",
    specialties: ["Machine Learning", "Deep Learning", "Natural Language Processing"],
    social: {
      linkedin: "https://linkedin.com",
      github: "https://github.com",
      email: "michael@techfieldsolution.com",
    },
  },
  {
    id: 4,
    name: "Emily Davis",
    role: "Senior Frontend Developer",
    image: "/images/team/member-4.webp",
    bio: "React specialist with a passion for creating performant and accessible web experiences. Emily leads our frontend development team.",
    specialties: ["React", "Next.js", "TypeScript", "Performance Optimization"],
    social: {
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
      github: "https://github.com",
      email: "emily@techfieldsolution.com",
    },
  },
  {
    id: 5,
    name: "Alex Thompson",
    role: "UX Design Lead",
    image: "/images/team/member-1.webp",
    bio: "Award-winning designer focused on creating user-centered experiences. Alex ensures every product we build delights users.",
    specialties: ["UX Research", "UI Design", "Design Systems", "Prototyping"],
    social: {
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
      email: "alex@techfieldsolution.com",
    },
  },
  {
    id: 6,
    name: "Lisa Chang",
    role: "Cybersecurity Consultant",
    image: "/images/team/member-2.webp",
    bio: "Certified security professional with expertise in enterprise security. Lisa protects our clients from evolving cyber threats.",
    specialties: ["Security Architecture", "Penetration Testing", "Compliance"],
    social: {
      linkedin: "https://linkedin.com",
      email: "lisa@techfieldsolution.com",
    },
  },
  {
    id: 7,
    name: "James Wilson",
    role: "Mobile Development Lead",
    image: "/images/team/member-3.webp",
    bio: "Full-stack mobile developer with apps downloaded millions of times. James leads our mobile development initiatives.",
    specialties: ["React Native", "iOS", "Android", "Flutter"],
    social: {
      linkedin: "https://linkedin.com",
      github: "https://github.com",
      email: "james@techfieldsolution.com",
    },
  },
  {
    id: 8,
    name: "Jennifer Adams",
    role: "Data Science Manager",
    image: "/images/team/member-4.webp",
    bio: "Data science expert helping businesses unlock insights from their data. Jennifer leads our analytics and BI practice.",
    specialties: ["Data Analytics", "Business Intelligence", "Python", "SQL"],
    social: {
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
      email: "jennifer@techfieldsolution.com",
    },
  },
];

const departments = [
  { name: "All", count: teamMembers.length },
  { name: "Leadership", count: 2 },
  { name: "Engineering", count: 4 },
  { name: "Design", count: 1 },
  { name: "Security", count: 1 },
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

function TeamHero() {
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
          // Our Team
        </span>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-tight mb-6">
          Meet the <span className="text-accent">Experts</span>
        </h1>
        <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
          A diverse team of passionate technologists, designers, and strategists 
          dedicated to delivering exceptional digital solutions.
        </p>
      </motion.div>
    </Section>
  );
}

// ===========================================
// Team Stats Section
// ===========================================

function TeamStats() {
  const { ref, opacity, y, prefersReducedMotion } = useScrollAnimation();

  const stats = [
    { value: "50+", label: "Team Members" },
    { value: "15+", label: "Years Combined Experience" },
    { value: "25+", label: "Certifications" },
    { value: "100%", label: "Client Satisfaction" },
  ];

  return (
    <Section background="secondary" spacing="md">
      <motion.div
        ref={ref}
        style={prefersReducedMotion ? {} : { opacity, y }}
        className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8"
      >
        {stats.map((stat, index) => (
          <div key={index} className="text-center">
            <p className="text-3xl md:text-4xl font-heading font-bold text-accent mb-2">
              {stat.value}
            </p>
            <p className="text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </motion.div>
    </Section>
  );
}

// ===========================================
// Team Member Card
// ===========================================

interface TeamMemberCardProps {
  member: typeof teamMembers[0];
  index: number;
}

function TeamMemberCard({ member, index }: TeamMemberCardProps) {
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
      <Card
        variant="interactive"
        padding="none"
        className="overflow-hidden h-full group"
      >
        {/* Image */}
        <div className="relative aspect-[4/5] overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/90 z-10" />
          <div className="absolute inset-0 bg-accent/20 flex items-center justify-center">
            <Users className="w-24 h-24 text-accent/40" />
          </div>
          
          {/* Overlay with Social Links */}
          <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 flex items-center justify-center">
            <div className="flex gap-3">
              {member.social.linkedin && (
                <a
                  href={member.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-card-dark border border-white/10 flex items-center justify-center text-muted-foreground hover:text-accent hover:border-accent transition-all"
                  aria-label={`${member.name}'s LinkedIn`}
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              )}
              {member.social.twitter && (
                <a
                  href={member.social.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-card-dark border border-white/10 flex items-center justify-center text-muted-foreground hover:text-accent hover:border-accent transition-all"
                  aria-label={`${member.name}'s Twitter`}
                >
                  <Twitter className="w-5 h-5" />
                </a>
              )}
              {member.social.github && (
                <a
                  href={member.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-card-dark border border-white/10 flex items-center justify-center text-muted-foreground hover:text-accent hover:border-accent transition-all"
                  aria-label={`${member.name}'s GitHub`}
                >
                  <Github className="w-5 h-5" />
                </a>
              )}
              {member.social.email && (
                <a
                  href={`mailto:${member.social.email}`}
                  className="w-10 h-10 rounded-full bg-card-dark border border-white/10 flex items-center justify-center text-muted-foreground hover:text-accent hover:border-accent transition-all"
                  aria-label={`Email ${member.name}`}
                >
                  <Mail className="w-5 h-5" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 md:p-6">
          <h3 className="text-xl font-heading font-bold text-foreground mb-1">
            {member.name}
          </h3>
          <p className="text-accent font-medium mb-3">{member.role}</p>
          <p className="text-muted-foreground text-sm leading-relaxed mb-4">
            {member.bio}
          </p>
          
          {/* Specialties */}
          <div className="flex flex-wrap gap-2">
            {member.specialties.slice(0, 3).map((specialty) => (
              <span
                key={specialty}
                className="px-2.5 py-1 bg-accent/10 text-accent text-xs rounded-full"
              >
                {specialty}
              </span>
            ))}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

// ===========================================
// Team Grid
// ===========================================

function TeamGrid() {
  return (
    <Section background="default" spacing="lg">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        {teamMembers.map((member, index) => (
          <TeamMemberCard key={member.id} member={member} index={index} />
        ))}
      </div>
    </Section>
  );
}

// ===========================================
// Values Section
// ===========================================

function ValuesSection() {
  const { ref, opacity, y, prefersReducedMotion } = useScrollAnimation();

  const values = [
    {
      title: "Collaboration",
      description: "We work together as one team, sharing knowledge and supporting each other to deliver outstanding results.",
    },
    {
      title: "Innovation",
      description: "We embrace new technologies and creative approaches to solve complex challenges.",
    },
    {
      title: "Excellence",
      description: "We hold ourselves to the highest standards in everything we do, from code quality to client communication.",
    },
    {
      title: "Growth",
      description: "We invest in continuous learning and development, helping each team member reach their full potential.",
    },
  ];

  return (
    <Section background="secondary" spacing="lg">
      <motion.div
        ref={ref}
        style={prefersReducedMotion ? {} : { opacity, y }}
      >
        <div className="text-center mb-12">
          <span className="text-gold text-sm font-medium tracking-wider uppercase mb-4 block">
            // Our Values
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
            What Drives <span className="text-accent">Us</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {values.map((value, index) => (
            <Card key={index} variant="default" padding="md" className="text-center">
              <h3 className="text-lg font-heading font-bold text-foreground mb-3">
                {value.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {value.description}
              </p>
            </Card>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}

// ===========================================
// Join Team CTA
// ===========================================

function JoinTeamCTA() {
  const { ref, opacity, y, prefersReducedMotion } = useScrollAnimation();

  return (
    <Section background="default" spacing="lg">
      <motion.div
        ref={ref}
        style={prefersReducedMotion ? {} : { opacity, y }}
        className="bg-gradient-to-br from-accent/10 to-gold/10 border border-white/10 rounded-2xl p-8 md:p-12 text-center"
      >
        <span className="text-gold text-sm font-medium tracking-wider uppercase mb-4 block">
          // Join Our Team
        </span>
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
          Want to Work With <span className="text-accent">Us</span>?
        </h2>
        <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
          We're always looking for talented individuals who are passionate about 
          technology and want to make a difference. Check out our open positions.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <AnimatedButton
            href="/careers"
            variant="primary"
            icon={<ArrowRight className="w-4 h-4" />}
            iconPosition="right"
          >
            View Open Positions
          </AnimatedButton>
          <AnimatedButton href="/contact" variant="outline">
            Contact Us
          </AnimatedButton>
        </div>
      </motion.div>
    </Section>
  );
}

// ===========================================
// Main Team Page
// ===========================================

export default function TeamPage() {
  return (
    <main>
      <TeamHero />
      <TeamStats />
      <TeamGrid />
      <ValuesSection />
      <JoinTeamCTA />
    </main>
  );
}
