"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, MapPin, Clock, Briefcase, CheckCircle2, ArrowUpRight, Upload, Building2, Users, Receipt } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { AnimatedButton } from "@/components/ui/animated-button";

interface Job {
    id: string;
    title: string;
    type: string;
    location: string;
    department: string;
    experience: string;
    description: string;
    responsibilities: string[];
    requirements: string[];
    benefits: string[];
}

export function JobDetailClient({ job }: { job: Job }) {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });

    const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);

    return (
        <div className="min-h-screen bg-background text-foreground" ref={containerRef}>
            {/* Decorative Background Elements */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-0 right-0 w-[40vw] h-[40vw] bg-gold/5 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 left-0 w-[30vw] h-[30vw] bg-gold/5 blur-[100px] rounded-full -translate-x-1/2 translate-y-1/2" />
            </div>

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 px-6 border-b border-white/5 overflow-hidden">
                <motion.div
                    style={{ y: heroY, opacity: heroOpacity }}
                    className="max-w-7xl mx-auto relative z-10"
                >
                    <Link
                        href="/careers"
                        className="inline-flex items-center gap-2 text-muted-foreground hover:text-gold transition-colors mb-8 sm:mb-12 group"
                    >
                        <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:border-gold/50 transition-colors bg-background">
                            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
                        </div>
                        <span className="text-sm font-medium">Back to Careers</span>
                    </Link>

                    <div className="max-w-4xl">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="flex flex-wrap items-center gap-3 mb-6">
                                <span className="px-3 py-1 rounded-full bg-gold/10 text-gold text-xs font-semibold tracking-wide uppercase border border-gold/20">
                                    {job.department}
                                </span>
                                <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                                <span className="text-muted-foreground text-sm font-medium">
                                    {job.type}
                                </span>
                            </div>

                            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-8 font-heading leading-[1.1] tracking-tight">
                                {job.title}
                            </h1>

                            <div className="flex flex-wrap items-center gap-6 sm:gap-10 text-muted-foreground border-t border-white/10 pt-8">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gold">
                                        <MapPin className="w-5 h-5" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-xs text-muted-foreground/60 uppercase tracking-wider font-semibold">Location</span>
                                        <span className="text-white font-medium">{job.location}</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gold">
                                        <Briefcase className="w-5 h-5" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-xs text-muted-foreground/60 uppercase tracking-wider font-semibold">Experience</span>
                                        <span className="text-white font-medium">{job.experience}</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gold">
                                        <Receipt className="w-5 h-5" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-xs text-muted-foreground/60 uppercase tracking-wider font-semibold">Salary</span>
                                        <span className="text-white font-medium">Competitive</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </section>

            {/* Main Content & Sidebar */}
            <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28 relative z-10">
                <div className="grid lg:grid-cols-[1fr_400px] gap-12 lg:gap-24">

                    {/* Left Column: Details */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="space-y-16"
                    >
                        {/* About */}
                        <section>
                            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 font-heading flex items-center gap-3">
                                <div className="w-8 h-1 bg-gold rounded-full" />
                                About the Role
                            </h2>
                            <div className="prose prose-invert prose-lg text-muted-foreground leading-relaxed max-w-none">
                                <p>{job.description}</p>
                                <p>
                                    We believe in building products that matter. As a {job.title}, you'll play a crucial role in shaping our technology and culture. You will work with a team of passionate individuals who are dedicated to excellence.
                                </p>
                            </div>
                        </section>

                        {/* Responsibilities */}
                        <section>
                            <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 font-heading flex items-center gap-3">
                                <div className="w-8 h-1 bg-gold rounded-full" />
                                Key Responsibilities
                            </h2>
                            <div className="bg-white/5 rounded-2xl p-8 border border-white/5 hover:border-white/10 transition-colors">
                                <ul className="space-y-4">
                                    {job.responsibilities.map((item, i) => (
                                        <li key={i} className="flex items-start gap-4 text-muted-foreground group">
                                            <div className="mt-1.5 w-5 h-5 rounded-full bg-gold/10 flex items-center justify-center shrink-0 border border-gold/20 group-hover:border-gold/50 transition-colors">
                                                <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                                            </div>
                                            <span className="leading-relaxed group-hover:text-white transition-colors">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </section>

                        {/* Requirements */}
                        <section>
                            <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 font-heading flex items-center gap-3">
                                <div className="w-8 h-1 bg-gold rounded-full" />
                                Requirements
                            </h2>
                            <ul className="grid sm:grid-cols-2 gap-4">
                                {job.requirements.map((item, i) => (
                                    <li key={i} className="bg-card-dark border border-white/5 p-5 rounded-xl flex items-start gap-3 hover:border-gold/30 transition-all group hover:-translate-y-1 duration-300">
                                        <CheckCircle2 className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                                        <span className="text-muted-foreground text-sm leading-relaxed group-hover:text-white transition-colors">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        {/* Application Form */}
                        <section id="application-form" className="pt-12 mt-12 border-t border-white/10">
                            <div className="relative overflow-hidden rounded-3xl bg-card-dark border border-white/10 p-8 md:p-12">
                                {/* Background Glow */}
                                <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 blur-[80px] rounded-full -translate-y-1/2 translate-x-1/2" />

                                <div className="relative z-10">
                                    <h2 className="text-3xl font-bold text-white mb-4 font-heading">Apply Now</h2>
                                    <p className="text-muted-foreground mb-10 max-w-xl">
                                        Ready to make an impact? Fill out the form below and we&apos;ll get back to you within 48 hours.
                                    </p>

                                    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-sm font-medium text-white ml-1">Full Name <span className="text-gold">*</span></label>
                                                <Input placeholder="John Doe" className="bg-black/30 border-white/10 text-white placeholder:text-white/20 focus:border-gold/50 h-14 rounded-xl px-5 transition-all focus:bg-black/50" />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-medium text-white ml-1">Email <span className="text-gold">*</span></label>
                                                <Input type="email" placeholder="john@example.com" className="bg-black/30 border-white/10 text-white placeholder:text-white/20 focus:border-gold/50 h-14 rounded-xl px-5 transition-all focus:bg-black/50" />
                                            </div>
                                        </div>

                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-sm font-medium text-white ml-1">Phone</label>
                                                <Input placeholder="+1 (555) 000-0000" className="bg-black/30 border-white/10 text-white placeholder:text-white/20 focus:border-gold/50 h-14 rounded-xl px-5 transition-all focus:bg-black/50" />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-medium text-white ml-1">LinkedIn / Portfolio</label>
                                                <Input placeholder="https://..." className="bg-black/30 border-white/10 text-white placeholder:text-white/20 focus:border-gold/50 h-14 rounded-xl px-5 transition-all focus:bg-black/50" />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-white ml-1">Resume/CV <span className="text-gold">*</span></label>
                                            <label className="block border-2 border-dashed border-white/10 rounded-2xl p-10 text-center bg-white/[0.02] hover:bg-white/[0.05] hover:border-gold/30 transition-all cursor-pointer group">
                                                <input type="file" className="hidden" />
                                                <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:bg-gold/10 transition-all duration-300">
                                                    <Upload className="w-6 h-6 text-muted-foreground group-hover:text-gold transition-colors" />
                                                </div>
                                                <p className="text-base text-white font-medium mb-1 group-hover:text-gold transition-colors">Click to upload or drag and drop</p>
                                                <p className="text-sm text-muted-foreground">PDF, DOC, DOCX up to 10MB</p>
                                            </label>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-white ml-1">Why do you want to join us?</label>
                                            <Textarea placeholder="Tell us about yourself..." className="bg-black/30 border-white/10 text-white placeholder:text-white/20 focus:border-gold/50 min-h-[160px] rounded-xl px-5 py-4 transition-all focus:bg-black/50 resize-none" />
                                        </div>

                                        <Button className="w-full bg-gold hover:bg-gold/90 text-black font-bold text-lg h-14 rounded-xl shadow-[0_4px_20px_rgba(229,185,65,0.2)] hover:shadow-[0_4px_30px_rgba(229,185,65,0.4)] transition-all transform hover:-translate-y-1 mt-4">
                                            Submit Application <ArrowUpRight className="ml-2 w-5 h-5" />
                                        </Button>
                                    </form>
                                </div>
                            </div>
                        </section>
                    </motion.div>

                    {/* Right Column: Sticky Sidebar - Benefits */}
                    <div className="relative">
                        <div className="sticky top-32 space-y-8">
                            {/* Quick Action Card */}
                            <div className="bg-card-dark border border-white/10 rounded-2xl p-8 text-center shadow-xl">
                                <h3 className="text-xl font-bold text-white mb-2">Interested in this role?</h3>
                                <p className="text-sm text-muted-foreground mb-6">Join our team and help us build the future.</p>
                                <Button
                                    onClick={() => document.getElementById('application-form')?.scrollIntoView({ behavior: 'smooth' })}
                                    className="w-full bg-white text-black hover:bg-white/90 font-semibold h-12 rounded-xl mb-3"
                                >
                                    Apply Now
                                </Button>
                                <p className="text-xs text-muted-foreground">Typically responds in 2 business days</p>
                            </div>

                            {/* Benefits List */}
                            <div className="bg-white/5 border border-white/5 rounded-2xl p-8">
                                <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                                    <Users className="w-5 h-5 text-gold" />
                                    Benefits & Perks
                                </h3>
                                <ul className="space-y-4">
                                    {job.benefits.map((benefit, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <CheckCircle2 className="w-4 h-4 text-gold/70 mt-0.5 shrink-0" />
                                            <span className="text-sm text-gray-300">{benefit}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Questions */}
                            <div className="rounded-2xl bg-gradient-to-br from-gold/20 to-transparent p-[1px]">
                                <div className="bg-black/80 backdrop-blur-sm rounded-2xl p-6">
                                    <h4 className="font-semibold text-white mb-2 text-sm">Have Questions?</h4>
                                    <p className="text-xs text-muted-foreground mb-4">Contact our recruiting team for more information.</p>
                                    <a href="mailto:careers@techfield.com" className="text-sm text-gold hover:underline">careers@techfield.com</a>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
