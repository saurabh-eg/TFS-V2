"use client";

import { use } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowLeft, Users, Hash, Zap } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

const platformData: Record<string, {
    name: string;
    url: string;
    handle: string;
    followers: string;
    posts: string;
    description: string;
    content: string[];
}> = {
    twitter: {
        name: "X (Twitter)",
        url: "https://twitter.com/techfieldsolution",
        handle: "@techfieldsolution",
        followers: "5,200+",
        posts: "1.2K",
        description: "Real-time updates, tech insights, and industry discussions.",
        content: ["Daily tech tips", "Industry news", "Behind the scenes", "Team highlights"],
    },
    linkedin: {
        name: "LinkedIn",
        url: "https://linkedin.com/company/techfieldsolution",
        handle: "Tech Field Solution",
        followers: "10,500+",
        posts: "450",
        description: "Professional insights, company news, and career opportunities.",
        content: ["Case studies", "Career posts", "Thought leadership", "Company updates"],
    },
    facebook: {
        name: "Facebook",
        url: "https://facebook.com/techfieldsolution",
        handle: "@techfieldsolution",
        followers: "8,300+",
        posts: "680",
        description: "Community updates, events, and client success stories.",
        content: ["Event coverage", "Client stories", "Team culture", "Announcements"],
    },
    instagram: {
        name: "Instagram",
        url: "https://instagram.com/techfieldsolution",
        handle: "@techfieldsolution",
        followers: "6,100+",
        posts: "320",
        description: "Visual stories, team culture, and creative projects.",
        content: ["Project showcases", "Office life", "Design work", "Team moments"],
    },
    youtube: {
        name: "YouTube",
        url: "https://youtube.com/@techfieldsolution",
        handle: "@techfieldsolution",
        followers: "3,400+",
        posts: "85",
        description: "Tutorials, webinars, and educational content.",
        content: ["Tech tutorials", "Webinars", "Product demos", "How-to guides"],
    },
    github: {
        name: "GitHub",
        url: "https://github.com/techfieldsolution",
        handle: "techfieldsolution",
        followers: "1,200+",
        posts: "28",
        description: "Open-source projects and code contributions.",
        content: ["Open source", "Code samples", "Documentation", "Community projects"],
    },
};

export default function SocialPlatformPage({ params }: { params: Promise<{ platform: string }> }) {
    const { platform } = use(params);
    const data = platformData[platform];

    if (!data) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-[#050505]">
            {/* Hero */}
            <section className="pt-32 pb-16 px-6">
                <div className="max-w-4xl mx-auto">
                    <Link
                        href="/social"
                        className="inline-flex items-center gap-2 text-[#999996] hover:text-[#EB7416] transition-colors mb-12 text-sm"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        All platforms
                    </Link>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="text-5xl lg:text-7xl font-bold text-white mb-4 font-heading tracking-tight">
                            {data.name}
                        </h1>
                        <p className="text-xl text-[#EB7416] mb-8">
                            {data.handle}
                        </p>
                        <p className="text-lg text-[#bcbdb9] max-w-xl leading-relaxed">
                            {data.description}
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Stats */}
            <section className="py-12 px-6 border-y border-[#282926]">
                <div className="max-w-4xl mx-auto">
                    <div className="grid grid-cols-3 gap-8">
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            className="text-center"
                        >
                            <Users className="w-5 h-5 text-[#EB7416] mx-auto mb-3" />
                            <div className="text-2xl font-bold text-white mb-1">{data.followers}</div>
                            <div className="text-sm text-[#999996]">Followers</div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-center"
                        >
                            <Hash className="w-5 h-5 text-[#e5b941] mx-auto mb-3" />
                            <div className="text-2xl font-bold text-white mb-1">{data.posts}</div>
                            <div className="text-sm text-[#999996]">Posts</div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-center"
                        >
                            <Zap className="w-5 h-5 text-[#EB7416] mx-auto mb-3" />
                            <div className="text-2xl font-bold text-white mb-1">Active</div>
                            <div className="text-sm text-[#999996]">Daily</div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Content Types */}
            <section className="py-20 px-6">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-sm text-[#EB7416] uppercase tracking-wider mb-8 font-medium">
                        What we share
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {data.content.map((item, i) => (
                            <motion.div
                                key={item}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.05 }}
                                className="p-4 bg-[#0a0a0a] border border-[#282926] rounded-xl hover:border-[#EB7416]/30 transition-colors"
                            >
                                <span className="text-white text-sm">{item}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 px-6 bg-[#0a0a0a] border-t border-[#282926]">
                <div className="max-w-xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-2xl font-bold text-white mb-4">Join our community</h2>
                        <p className="text-[#999996] mb-8">
                            Follow us on {data.name} for the latest updates and content.
                        </p>
                        <a
                            href={data.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-[#EB7416] text-black font-semibold rounded-xl hover:bg-[#FF8C2E] transition-colors"
                        >
                            Follow on {data.name}
                            <ArrowUpRight className="w-4 h-4" />
                        </a>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
