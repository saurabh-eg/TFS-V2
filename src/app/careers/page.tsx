"use client";

import { motion } from "framer-motion";
import { Briefcase, MapPin, Clock, ArrowUpRight, Sparkles, TrendingUp, Shield, Laptop } from "lucide-react";
import Link from "next/link";

const jobOpenings = [
    {
        id: "full-stack-development",
        title: "Full Stack Developer",
        type: "Full-time",
        location: "Kolkata / Remote",
        department: "Engineering",
        experience: "2-4 years",
    },
    {
        id: "ui-ux-designer",
        title: "UI/UX Designer",
        type: "Full-time",
        location: "Remote",
        department: "Design",
        experience: "3+ years",
    },
    {
        id: "mobile-developer",
        title: "Mobile App Developer",
        type: "Full-time",
        location: "Remote",
        department: "Engineering",
        experience: "2-5 years",
    },
    {
        id: "digital-marketing-specialist",
        title: "Digital Marketing Specialist",
        type: "Full-time",
        location: "Kolkata",
        department: "Marketing",
        experience: "1-3 years",
    },
];

const perks = [
    { icon: Sparkles, title: "Learning Budget", desc: "Annual allowance for courses", image: "/images/careers/perk-learning.png" },
    { icon: TrendingUp, title: "Career Growth", desc: "Clear advancement paths", image: "/images/careers/perk-career.png" },
    { icon: Shield, title: "Health Coverage", desc: "Full medical insurance", image: "/images/careers/perk-health.png" },
    { icon: Laptop, title: "Remote Work", desc: "Work from anywhere", image: "/images/careers/perk-remote.png" },
];

export default function CareersPage() {
    return (
        <div className="min-h-screen bg-[#050505]">
            {/* Hero */}
            <section className="relative pt-32 pb-24 px-6 overflow-hidden">
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="/images/careers-hero.png"
                        alt="Tech Field Solution Team"
                        className="w-full h-full object-cover"
                    />
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-[#050505]/85" />
                    {/* Gold accent gradient on right */}
                    <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[#e5b941]/5" />
                </div>

                <div className="max-w-6xl mx-auto relative z-10">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8 }}
                        className="grid lg:grid-cols-2 gap-12 items-center"
                    >
                        {/* Left Content */}
                        <div>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="inline-flex items-center gap-2 px-4 py-2 bg-[#e5b941]/10 border border-[#e5b941]/30 rounded-full mb-8"
                            >
                                <span className="w-2 h-2 bg-[#e5b941] rounded-full animate-pulse" />
                                <span className="text-sm text-[#e5b941] font-medium">We&apos;re hiring</span>
                            </motion.div>

                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 font-heading leading-[1.1] tracking-tight"
                            >
                                Build the <span className="text-[#e5b941]">future</span> with us
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 }}
                                className="text-lg text-[#bcbdb9] leading-relaxed max-w-lg mb-8"
                            >
                                Join a team of innovators, builders, and dreamers. We&apos;re creating digital solutions that transform businesses.
                            </motion.p>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                                className="flex flex-wrap gap-4"
                            >
                                <Link
                                    href="#positions"
                                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#EB7416] text-black font-semibold rounded-xl hover:bg-[#FF8C2E] transition-colors"
                                >
                                    View Open Roles
                                    <ArrowUpRight className="w-4 h-4" />
                                </Link>
                                <Link
                                    href="/about"
                                    className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#e5b941]/50 text-[#e5b941] font-semibold rounded-xl hover:bg-[#e5b941]/10 transition-colors"
                                >
                                    Our Culture
                                </Link>
                            </motion.div>
                        </div>

                        {/* Right - Benefits Container */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.4 }}
                            className="relative"
                        >
                            <div className="bg-[#0a0a0a]/95 backdrop-blur-xl rounded-3xl border border-[#282926] overflow-hidden">
                                {/* Header */}
                                <div className="px-6 py-5 border-b border-[#282926]">
                                    <h3 className="text-lg font-semibold text-white">Why join us?</h3>
                                </div>

                                {/* 2x2 Grid of Benefits */}
                                <div className="grid grid-cols-2">
                                    {perks.map((perk, i) => (
                                        <div
                                            key={perk.title}
                                            className={`relative overflow-hidden ${i < 2 ? 'border-b border-[#282926]' : ''} ${i % 2 === 0 ? 'border-r border-[#282926]' : ''} group`}
                                        >
                                            {/* Background Image */}
                                            <img
                                                src={perk.image}
                                                alt={perk.title}
                                                className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-50 transition-opacity duration-300"
                                            />
                                            {/* Overlay */}
                                            <div className="absolute inset-0 bg-[#0a0a0a]/70 group-hover:bg-[#0a0a0a]/60 transition-colors" />

                                            {/* Content */}
                                            <div className="relative p-8 flex flex-col min-h-[200px] justify-end">
                                                <h4 className="text-xl font-bold text-white mb-2 group-hover:text-[#e5b941] transition-colors">{perk.title}</h4>
                                                <p className="text-sm text-[#e0e0e0] font-medium leading-relaxed drop-shadow-md">{perk.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Decorative accent line */}
                            <div className="absolute -bottom-2 left-6 right-6 h-1 bg-[#EB7416]/50 rounded-full" />
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Stats */}
            <section className="py-16 px-6 border-y border-[#282926]">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { value: "50+", label: "Team Members" },
                            { value: "4.8", label: "Glassdoor Rating" },
                            { value: "92%", label: "Retention Rate" },
                            { value: "15+", label: "Countries" },
                        ].map((stat, i) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="text-center"
                            >
                                <div className="text-4xl font-bold text-[#EB7416] mb-2">{stat.value}</div>
                                <div className="text-sm text-[#999996]">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Open Positions */}
            <section id="positions" className="py-24 px-6">
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="mb-12"
                    >
                        <h2 className="text-3xl font-bold text-white mb-3 font-heading">Open Positions</h2>
                        <p className="text-[#999996]">Find your next opportunity</p>
                    </motion.div>

                    <div className="space-y-3">
                        {jobOpenings.map((job, index) => (
                            <motion.div
                                key={job.id}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <Link
                                    href={`/careers/${job.id}`}
                                    className="group block bg-[#0a0a0a] hover:bg-[#0f0f0f] border border-[#282926] hover:border-[#EB7416]/50 rounded-xl p-6 transition-all duration-300"
                                >
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-3 mb-2">
                                                <h3 className="text-lg font-semibold text-white truncate group-hover:text-[#EB7416] transition-colors">
                                                    {job.title}
                                                </h3>
                                                <span className="shrink-0 text-xs text-[#e5b941] bg-[#e5b941]/10 px-2.5 py-1 rounded-full font-medium">
                                                    {job.department}
                                                </span>
                                            </div>
                                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#999996]">
                                                <span className="flex items-center gap-1.5">
                                                    <Briefcase className="w-3.5 h-3.5" />
                                                    {job.type}
                                                </span>
                                                <span className="flex items-center gap-1.5">
                                                    <MapPin className="w-3.5 h-3.5" />
                                                    {job.location}
                                                </span>
                                                <span className="flex items-center gap-1.5">
                                                    <Clock className="w-3.5 h-3.5" />
                                                    {job.experience}
                                                </span>
                                            </div>
                                        </div>
                                        <ArrowUpRight className="w-5 h-5 text-[#999996] group-hover:text-[#EB7416] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 px-6 bg-[#0a0a0a] border-t border-[#282926]">
                <div className="max-w-2xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-2xl font-bold text-white mb-4 font-heading">
                            Don&apos;t see a perfect fit?
                        </h2>
                        <p className="text-[#999996] mb-8">
                            We&apos;re always looking for exceptional talent. Send us your resume.
                        </p>
                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-[#e5b941] text-black font-semibold rounded-full hover:bg-[#d4a836] transition-colors"
                        >
                            Get in Touch
                            <ArrowUpRight className="w-4 h-4" />
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
