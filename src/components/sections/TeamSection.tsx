"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import {
    Linkedin,
    Twitter,
    Github,
    Mail,
    Users
} from "lucide-react";
import { Section } from "@/components/layout/Section";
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
        bio: "Visionary leader with 15+ years in tech innovation. David founded Tech Field Solution.",
        social: {
            linkedin: "https://linkedin.com",
            twitter: "https://twitter.com",
            email: "david@techfieldsolution.com",
        },
    },
    {
        id: 2,
        name: "Sarah Johnson",
        role: "CTO",
        image: "/images/team/member-2.webp",
        bio: "Cloud architecture expert and former AWS engineer. Sarah leads our technical strategy.",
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
        role: "AI Lead",
        image: "/images/team/member-3.webp",
        bio: "PhD in Machine Learning. Michael builds AI solutions that drive measurable business outcomes.",
        social: {
            linkedin: "https://linkedin.com",
            github: "https://github.com",
            email: "michael@techfieldsolution.com",
        },
    },
    {
        id: 4,
        name: "Emily Davis",
        role: "Frontend Lead",
        image: "/images/team/member-4.webp",
        bio: "React specialist with a passion for creating performant and accessible web experiences.",
        social: {
            linkedin: "https://linkedin.com",
            twitter: "https://twitter.com",
            github: "https://github.com",
            email: "emily@techfieldsolution.com",
        },
    },
];

// ===========================================
// Team Section Component
// ===========================================

export function TeamSection() {
    const prefersReducedMotion = useReducedMotion();

    return (
        <Section background="default" spacing="lg">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12 lg:mb-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: prefersReducedMotion ? 0.1 : 0.6 }}
                >
                    <span className="text-gold text-sm font-medium tracking-wider uppercase mb-4 block">
            // Meet Our Team
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground leading-tight">
                        Creative Minds Behind <br />
                        Our <span className="text-gold">Success</span>
                    </h2>
                </motion.div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                {teamMembers.map((member, index) => (
                    <TeamMemberCard key={member.id} member={member} index={index} />
                ))}
            </div>
        </Section>
    );
}

function TeamMemberCard({ member, index }: { member: typeof teamMembers[0]; index: number }) {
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
                className="overflow-hidden h-full group bg-card-dark border border-white/5"
            >
                {/* Image Area */}
                <div className="relative aspect-4/5 overflow-hidden bg-secondary/50">
                    {/* Placeholder/Icon if image fails */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-20">
                        <Users className="w-20 h-20 text-accent" />
                    </div>

                    {/* Real image would go here */}

                    {/* Overlay with Social Links */}
                    <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 flex items-center justify-center">
                        <div className="flex gap-3">
                            {member.social.linkedin && (
                                <SocialLink href={member.social.linkedin} icon={Linkedin} />
                            )}
                            {member.social.twitter && (
                                <SocialLink href={member.social.twitter} icon={Twitter} />
                            )}
                            {member.social.github && (
                                <SocialLink href={member.social.github} icon={Github} />
                            )}
                            {member.social.email && (
                                <SocialLink href={`mailto:${member.social.email}`} icon={Mail} />
                            )}
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="p-5">
                    <h3 className="text-lg font-heading font-bold text-foreground mb-1 group-hover:text-accent transition-colors duration-300">
                        {member.name}
                    </h3>
                    <p className="text-muted-foreground text-sm font-medium mb-2">{member.role}</p>
                </div>
            </Card>
        </motion.div>
    );
}

function SocialLink({ href, icon: Icon }: { href: string; icon: any }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-card-dark border border-white/10 flex items-center justify-center text-muted-foreground hover:text-accent hover:border-accent transition-all duration-300"
        >
            <Icon className="w-5 h-5" />
        </a>
    );
}

export default TeamSection;
