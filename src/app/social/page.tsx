"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const socialPlatforms = [
    { name: "X", slug: "twitter", handle: "@techfieldsolution", followers: "5.2K" },
    { name: "LinkedIn", slug: "linkedin", handle: "Tech Field Solution", followers: "10.5K" },
    { name: "Facebook", slug: "facebook", handle: "@techfieldsolution", followers: "8.3K" },
    { name: "Instagram", slug: "instagram", handle: "@techfieldsolution", followers: "6.1K" },
    { name: "YouTube", slug: "youtube", handle: "@techfieldsolution", followers: "3.4K" },
    { name: "GitHub", slug: "github", handle: "techfieldsolution", followers: "1.2K" },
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
                                key={platform.slug}
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <Link
                                    href={`/social/${platform.slug}`}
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
                                        <span className="text-[#e5b941] text-sm font-medium">
                                            {platform.followers}
                                        </span>
                                        <ArrowUpRight className="w-5 h-5 text-[#999996] group-hover:text-[#EB7416] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter */}
            <section className="py-24 px-6 bg-[#0a0a0a] border-t border-[#282926]">
                <div className="max-w-xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-2xl font-bold text-white mb-4">Stay in the loop</h2>
                        <p className="text-[#999996] mb-8">
                            Get weekly insights on technology, design, and business delivered to your inbox.
                        </p>
                        <form className="flex flex-col sm:flex-row gap-3">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 px-5 py-3.5 bg-[#050505] border border-[#282926] rounded-xl text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416] transition-colors"
                            />
                            <button
                                type="submit"
                                className="px-6 py-3.5 bg-[#EB7416] text-black font-semibold rounded-xl hover:bg-[#FF8C2E] transition-colors"
                            >
                                Subscribe
                            </button>
                        </form>
                        <p className="text-[#494a46] text-xs mt-4">
                            No spam. Unsubscribe anytime.
                        </p>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
