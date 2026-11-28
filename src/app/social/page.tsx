"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "@/components/icons";
import Link from "next/link";
import { siteConfig } from "@/config/site";

// Real profiles only (links come from siteConfig.social). No follower counts:
// they go stale and buyers check them.
const socialPlatforms = [
    { name: "LinkedIn", handle: "Tech Field Solution", desc: "Company news, projects and hiring", url: siteConfig.social.linkedin },
    { name: "X", handle: "@techfieldsol", desc: "Quick updates and tech notes", url: siteConfig.social.twitter },
    { name: "Instagram", handle: "@techfieldsolution", desc: "Project work and behind the scenes", url: siteConfig.social.instagram },
    { name: "Facebook", handle: "Tech Field Solution", desc: "Updates for clients and partners", url: siteConfig.social.facebook },
    { name: "YouTube", handle: "@ExploreTechwithTFS", desc: "Tech videos and tutorials", url: siteConfig.social.youtube },
    { name: "GitHub", handle: "techfieldsolution", desc: "Code and open source", url: siteConfig.social.github },
];

export default function SocialPage() {
    return (
        <div className="min-h-screen bg-[#050505]">
            {/* Hero */}
            <section className="pt-32 pb-16 px-6">
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#EB7416]/10 rounded-full mb-8">
                            <span className="text-sm text-[#EB7416] font-medium">Stay Connected</span>
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 font-heading tracking-tight">
                            Let&apos;s connect
                        </h1>
                        <p className="text-xl text-[#bcbdb9] max-w-lg">
                            Follow our journey across platforms. We share insights, updates, and behind-the-scenes content.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Social Grid */}
            <section className="pb-24 px-6">
                <div className="max-w-4xl mx-auto">
                    <div className="space-y-1">
                        {socialPlatforms.map((platform, index) => (
                            <motion.div
                                key={platform.name}
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <a
                                    href={platform.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Tech Field Solution on ${platform.name} (opens in a new tab)`}
                                    className="group flex items-center justify-between py-6 border-b border-[#282926] hover:border-[#EB7416]/50 transition-colors"
                                >
                                    <div className="flex items-baseline gap-4">
                                        <span className="text-3xl lg:text-5xl font-bold text-white group-hover:text-[#EB7416] transition-colors">
                                            {platform.name}
                                        </span>
                                        <span className="text-[#999996] text-sm hidden sm:block">
                                            {platform.handle}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-6">
                                        <span className="text-[#999996] text-sm hidden md:block">
                                            {platform.desc}
                                        </span>
                                        <ArrowUpRight className="w-5 h-5 text-[#999996] group-hover:text-[#EB7416] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                                    </div>
                                </a>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact CTA (replaces a newsletter form that never sent anything) */}
            <section className="py-24 px-6 bg-[#0a0a0a] border-t border-[#282926]">
                <div className="max-w-xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-2xl font-bold text-white mb-4">Have a project in mind?</h2>
                        <p className="text-[#999996] mb-8">
                            Tell us what you want to build. We reply within 24 hours.
                        </p>
                        <Link
                            href="/contact"
                            className="inline-block px-6 py-3.5 bg-[#EB7416] text-black font-semibold rounded-xl hover:bg-[#FF8C2E] transition-colors"
                        >
                            Get a Fixed Quote
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
