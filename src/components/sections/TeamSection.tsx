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
        name: "Shashi Bhushan Kumar",
        role: "Co-Founder & CTO",
        image: "/images/team/shashi.jpg",
        bio: "As Co-Founder and CTO, Shashi is the technical architect behind Tech Field Solution. He leads our development team, sets our technology standards, and specializes in building scalable, secure, and AI-driven applications.",
        social: {
            linkedin: "https://linkedin.com",
            twitter: "https://twitter.com",
            email: "shashi@techfieldsolution.com",
        },
    },
    {
        id: 2,
        name: "Saurabh Kumar Mishra",
        role: "Senior Developer & Technical Lead",
        image: "/images/team/saurabh.png",
        bio: "As our Senior Developer and Technical Lead, Saurabh guides our development team's technical strategy. He is an expert in MERN stack, AI, APP development and is responsible for architecting our most complex projects, mentoring other developers, and ensuring we maintain the highest standards of code quality.",
        social: {
            linkedin: "https://linkedin.com",
            github: "https://github.com",
            twitter: "https://twitter.com",
            email: "saurabh@techfieldsolution.com",
        },
    },
    {
        id: 3,
        name: "Ajit Kumar Yadav",
        role: "Co-Founder",
        image: "/images/team/ajit.jpg",
        bio: "As Co-Founder, Ajit leads the company's overall strategy and client partnerships. He is passionate about understanding your business goals and ensuring that our team delivers innovative digital solutions that drive real, measurable growth.",
        social: {
            linkedin: "https://linkedin.com",
            email: "ajit@techfieldsolution.com",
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
                    <span className="text-accent text-sm font-medium tracking-wider uppercase mb-4 block">
                        Meet Our Team
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground leading-tight">
                        Creative Minds Behind <br />
                        Our Success
                    </h2>
                </motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 justify-center">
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
                variant="default"
                padding="none"
                className="overflow-hidden h-full group bg-card border border-border/50 hover:border-accent/50 transition-colors duration-300"
            >
                {/* Image Area */}
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                    <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />

                    {/* Overlay with Social Links */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 flex items-center justify-center backdrop-blur-sm">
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
                    <h3 className="text-lg font-heading font-bold text-foreground mb-1 group-hover:text-gold transition-colors duration-300">
                        {member.name}
                    </h3>
                    <p className="text-accent text-sm font-semibold uppercase tracking-wider mb-4">{member.role}</p>
                    <p className="text-muted-foreground text-sm leading-relaxed border-t border-white/5 pt-4">
                        {member.bio}
                    </p>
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
