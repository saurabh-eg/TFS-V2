"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Briefcase, MapPin, Clock, ArrowUpRight } from "@/components/icons";
import Link from "next/link";
import { AnimatedButton } from "@/components/ui/animated-button";

interface JobCard {
    id: string;
    title: string;
    type: string;
    location: string;
    department: string;
    experience: string;
}

// Only perks we actually offer.
const perks = [
    { title: "Real Client Projects", desc: "Ship live products for clients in India and abroad", image: "/images/careers/perk-career.webp" },
    { title: "Modern Stack", desc: "Next.js, React Native, Node.js and AI tools", image: "/images/careers/perk-learning.webp" },
    { title: "Career Growth", desc: "Clear advancement paths", image: "/images/careers/perk-health.webp" },
    { title: "Remote Work", desc: "Work from anywhere", image: "/images/careers/perk-remote.webp" },
];

export default function CareersPage() {
    // null while loading; [] means no openings right now (no sample jobs).
    const [jobs, setJobs] = useState<JobCard[] | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const res = await fetch("/api/careers");
                const data = await res.json();
                if (data.success && Array.isArray(data.data?.items)) {
                    const mapped = data.data.items.map((item: { slug?: string; _id: string; title: string; type: string; location: string; department: string; experience: string }) => ({
                        id: item.slug || item._id,
                        title: item.title,
                        type: item.type,
                        location: item.location,
                        department: item.department,
                        experience: item.experience,
                    }));
                    setJobs(mapped);
                }
            } catch (error) {
                console.error("Error fetching jobs:", error);
                setJobs([]);
            }
        };
        fetchJobs();
    }, []);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });


    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

    return (
        <div className="min-h-screen bg-[#050505]" ref={containerRef}>
            {/* Hero */}
            <section className="relative pt-32 pb-24 px-6 overflow-hidden">
                {/* Background Image */}
                <motion.div
                    style={{ y, scale }}
                    className="absolute inset-0 z-0 will-change-transform"
                >
                    <img
                        src="/images/careers-hero.webp"
                        alt="Tech Field Solution Team"
                        className="w-full h-full object-cover"
                    />
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-[#050505]/85" />
                    {/* Gold accent gradient on right */}
                    <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[#e5b941]/5" />
                </motion.div>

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
                                className="inline-flex items-center gap-2 mb-8"
                            >
                                <span className="text-[#e5b941] font-medium tracking-widest uppercase text-sm">
                                    Careers
                                </span>
                            </motion.div>

                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 font-heading leading-[1.1] tracking-tight relative"
                            >
                                Careers at <span className="text-[#e5b941]">Tech Field Solution</span>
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
                                <AnimatedButton href="#positions">View Open Roles</AnimatedButton>
                                <AnimatedButton href="/about" variant="outline">Our Culture</AnimatedButton>
                            </motion.div>
                        </div>

                        {/* Right - Benefits Container */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.4 }}
                            className="relative"
                        >
                            <div className="bg-[#0a0a0a]/95 backdrop-blur-xl border border-[#282926] overflow-hidden">
                                {/* Header */}
                                <div className="px-8 py-6 border-b border-[#282926]">
                                    <h3 className="text-xl font-semibold text-white">Why join us?</h3>
                                </div>

                                {/* 2x2 Grid of Benefits with Gaps */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-[#111]">
                                    {perks.map((perk, i) => (
                                        <div
                                            key={perk.title}
                                            className="relative overflow-hidden bg-black group border border-[#282926]"
                                        >
                                            {/* Background Image */}
                                            <img
                                                src={perk.image}
                                                alt={perk.title}
                                                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-300"
                                            />
                                            {/* Overlay */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/30 opacity-90 transition-opacity" />

                                            {/* Content */}
                                            <div className="relative p-6 flex flex-col min-h-[140px] sm:min-h-[180px] justify-end">
                                                <h4 className="text-lg font-bold text-white mb-1 group-hover:text-[#e5b941] transition-colors">{perk.title}</h4>
                                                <p className="text-sm text-[#bababa] font-medium leading-relaxed">{perk.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Decorative accent line */}
                            <div className="absolute -bottom-2 left-6 right-6 h-1 bg-[#e5b941] rounded-full" />
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Stats */}
            <section className="py-16 px-6 border-y border-[#282926]">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { value: "2025", label: "Founded" },
                            { value: "10+", label: "Projects Delivered" },
                            { value: "10+", label: "Clients Served" },
                            { value: "MSME", label: "Udyam Registered" },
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

                    {jobs === null && (
                        <div className="space-y-3" aria-busy="true" aria-label="Loading open positions">
                            {[0, 1].map((i) => (
                                <div key={i} className="h-24 rounded-xl border border-white/10 bg-[#0a0a0a] animate-pulse" />
                            ))}
                        </div>
                    )}

                    {jobs !== null && jobs.length === 0 && (
                        <div className="rounded-xl border border-white/10 bg-[#0a0a0a] p-8 text-center">
                            <h3 className="text-lg font-semibold text-white mb-2">No open positions right now</h3>
                            <p className="text-[#999996]">
                                We post new roles here as soon as they open. You can still send us your CV
                                and we&apos;ll keep it on file.
                            </p>
                        </div>
                    )}

                    <div className="space-y-3">
                        {(jobs ?? []).map((job, index) => (
                            <motion.div
                                key={job.id}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <Link
                                    href={`/careers/${job.id}`}
                                    className={`group block border rounded-xl p-6 transition-all duration-300 relative overflow-hidden ${index === 0
                                        ? "bg-gold border-gold"
                                        : "bg-[#0a0a0a] border-white/10 hover:border-gold"
                                        }`}
                                >
                                    {/* Animated Background Overlay (Top to Bottom Sweep) */}
                                    <div className={`absolute inset-0 bg-gold z-0 transform transition-transform duration-500 ease-out origin-top ${index === 0
                                        ? "scale-y-100"
                                        : "scale-y-0 group-hover:scale-y-100"
                                        }`} />

                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-3 mb-2">
                                                <h3 className={`text-lg font-semibold truncate transition-colors duration-300 ${index === 0
                                                    ? "text-black"
                                                    : "text-white group-hover:text-black"
                                                    }`}>
                                                    {job.title}
                                                </h3>
                                                <span className={`shrink-0 text-xs px-2.5 py-1 rounded-full font-medium border transition-colors duration-300 ${index === 0
                                                    ? "text-white bg-black border-black"
                                                    : "text-gold bg-gold/10 border-gold/20 group-hover:bg-black group-hover:text-white group-hover:border-black"
                                                    }`}>
                                                    {job.department}
                                                </span>
                                            </div>
                                            <div className={`flex flex-wrap items-center gap-x-4 gap-y-1 text-sm transition-colors duration-300 ${index === 0
                                                ? "text-black/80"
                                                : "text-[#999996] group-hover:text-black/80"
                                                }`}>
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
                                        <div className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 ${index === 0
                                            ? "bg-black border-black"
                                            : "border-white/20 group-hover:bg-black group-hover:border-black"
                                            }`}>
                                            <ArrowUpRight className={`w-5 h-5 transition-colors duration-300 ${index === 0
                                                ? "text-white"
                                                : "text-gray-400 group-hover:text-white"
                                                }`} />
                                        </div>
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
