"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, MapPin, Clock, Briefcase, CheckCircle2, ArrowUpRight, Upload, Building2, Users, Receipt } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

export interface Job {
    id: string;
    _id?: string;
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
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [linkedin, setLinkedin] = useState("");
    const [cvFile, setCvFile] = useState<File | null>(null);
    const [coverLetter, setCoverLetter] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });

    const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);

    // Mobile-specific scroll animations for cards
    const cardsY = useTransform(scrollYProgress, [0, 0.3], ["0%", "100%"]);
    const cardsOpacity = useTransform(scrollYProgress, [0, 0.2, 0.3], [1, 0.5, 0]);
    const cardsScale = useTransform(scrollYProgress, [0, 0.3], [1, 0.8]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!name.trim() || !email.trim()) {
            toast.error("Please fill in Name and Email fields.");
            return;
        }

        if (!phone.trim()) {
            toast.error("Please enter your phone number.");
            return;
        }

        if (!linkedin.trim()) {
            toast.error("Please enter your LinkedIn or Portfolio URL.");
            return;
        }

        if (!cvFile) {
            toast.error("Please upload your CV/Resume.");
            return;
        }

        if (!coverLetter.trim()) {
            toast.error("Please tell us why you want to join us.");
            return;
        }

        setIsSubmitting(true);
        const toastId = toast.loading("Submitting your application...");

        try {
            const formData = new FormData();
            formData.append("jobId", job._id || job.id);
            formData.append("name", name);
            formData.append("email", email);
            formData.append("phone", phone);
            formData.append("linkedin", linkedin);
            formData.append("coverLetter", coverLetter);
            formData.append("file", cvFile);

            const res = await fetch("/api/careers/apply", {
                method: "POST",
                body: formData,
            });

            const result = await res.json();

            if (res.ok && result.success) {
                toast.success("Application submitted successfully!", { id: toastId });
                setName("");
                setEmail("");
                setPhone("");
                setLinkedin("");
                setCvFile(null);
                setCoverLetter("");
            } else {
                toast.error(result.message || "Failed to submit application.", { id: toastId });
            }
        } catch (error) {
            console.error("Error submitting application:", error);
            toast.error("Something went wrong. Please try again.", { id: toastId });
        } finally {
            setIsSubmitting(false);
        }
    };


    return (
        <div className="min-h-screen bg-background text-foreground" ref={containerRef}>
            {/* Hero Section */}

            <section className="relative min-h-[95vh] flex items-center justify-center px-6 pt-32 pb-20 overflow-hidden">
                {/* Background Image with Enhanced Parallax & Depth */}
                <motion.div
                    style={{ y: heroY }}
                    className="absolute inset-0 z-0"
                >
                    <Image
                        src="/images/careers/office-hero.webp"
                        alt="Tech Field Solution Office"
                        fill
                        sizes="100vw"
                        priority
                        className="object-cover opacity-60 grayscale-[0.3] scale-105"
                    />
                    {/* Multi-layered cinematic overlays */}
                    <div className="absolute inset-0 bg-gradient-to-b from-background via-background/40 to-background" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(5,5,5,0.9)_100%)]" />
                </motion.div>

                <motion.div
                    style={{ opacity: heroOpacity }}
                    className="max-w-7xl mx-auto relative z-10 w-full"
                >
                    <div className="flex flex-col items-center text-center max-w-5xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                            className="w-full flex flex-col items-center"
                        >
                            {/* Back Navigation */}
                            <Link
                                href="/careers"
                                className="inline-flex items-center gap-2 text-muted-foreground hover:text-gold transition-colors mb-10"
                            >
                                <ArrowLeft className="w-4 h-4" />
                                Back to Careers
                            </Link>



                            <h1 className="text-4xl md:text-6xl lg:text-[74px] font-bold mb-12 font-heading leading-[1.1] tracking-tight max-w-4xl">
                                <span className="text-white">{job.title.split(' ')[0]}</span> <span className="text-gold">{job.title.split(' ').slice(1).join(' ')}</span>
                            </h1>

                            <div className="flex flex-col items-center gap-8 mb-20">
                                {/* Human Connection: The Hiring Lead */}
                                <div className="flex items-center gap-4 bg-[#1e2939] rounded-full pl-2 pr-6 py-2 border border-white/10 hover:border-gold/30 transition-colors">
                                    <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-gold/30">
                                        <Image
                                            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100&h=100"
                                            alt="Hiring Specialist"
                                            width={40}
                                            height={40}
                                            className="object-cover"
                                        />
                                    </div>
                                    <div className="text-left">
                                        <p className="text-white text-xs font-bold leading-tight">Sarah Jenkins</p>
                                        <p className="text-white/40 text-[9px] uppercase tracking-widest font-bold">Hiring Specialist</p>
                                    </div>
                                </div>
                            </div>


                            {/* Job Quick Info - Refined Asymmetric Cards */}
                            <motion.div
                                style={{
                                    y: cardsY,
                                    opacity: cardsOpacity,
                                    scale: cardsScale
                                }}
                                className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-4xl px-4"
                            >
                                <div className="bg-[#1e2939] rounded-[32px] border border-white/5 p-8 flex flex-col items-center gap-3 hover:bg-[#263548] transition-colors group">
                                    <MapPin className="w-5 h-5 text-gold/60 group-hover:text-gold transition-colors" />
                                    <span className="text-[9px] text-white/30 uppercase tracking-[0.2em] font-black">Location</span>
                                    <span className="text-white font-bold text-xl tracking-tight">{job.location}</span>
                                </div>
                                <div className="bg-[#1e2939] rounded-[32px] border border-white/10 p-8 flex flex-col items-center gap-3 hover:bg-gold hover:text-black transition-all group md:scale-105 z-20 shadow-2xl shadow-gold/10">
                                    <Briefcase className="w-5 h-5 text-gold group-hover:text-black transition-colors" />
                                    <span className="text-[9px] text-white/40 group-hover:text-black/60 uppercase tracking-[0.2em] font-black">Contract</span>
                                    <span className="text-white group-hover:text-black font-bold text-xl tracking-tight">{job.experience}</span>
                                </div>
                                <div className="bg-[#1e2939] rounded-[32px] border border-white/5 p-8 flex flex-col items-center gap-3 hover:bg-[#263548] transition-colors group">
                                    <Receipt className="w-5 h-5 text-gold/60 group-hover:text-gold transition-colors" />
                                    <span className="text-[9px] text-white/30 uppercase tracking-[0.2em] font-black">Package</span>
                                    <span className="text-white font-bold text-xl tracking-tight">Enterprise</span>
                                </div>
                            </motion.div>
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
                                    We believe in building products that matter. As a {job.title}, you&apos;ll play a crucial role in shaping our technology and culture. You will work with a team of passionate individuals who are dedicated to excellence.
                                </p>
                            </div>
                        </section>

                        {/* Responsibilities */}
                        <section>
                            <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 font-heading flex items-center gap-3">
                                <div className="w-8 h-1 bg-gold rounded-full" />
                                Key Responsibilities
                            </h2>
                            <div className="bg-card-dark rounded-2xl p-8 border border-white/5 hover:border-white/10 transition-colors">
                                <ul className="space-y-4">
                                    {job.responsibilities.map((item, i) => (
                                        <li key={i} className="flex items-start gap-4 text-muted-foreground group">
                                            <div className="mt-1.5 w-5 h-5 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10 group-hover:border-gold/50 transition-colors">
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

                                <div className="relative z-10">
                                    <h2 className="text-3xl font-bold text-white mb-4 font-heading">Apply Now</h2>
                                    <p className="text-muted-foreground mb-10 max-w-xl">
                                        Ready to make an impact? Fill out the form below and we&apos;ll get back to you within 48 hours.
                                    </p>

                                    <form className="space-y-6" onSubmit={handleSubmit}>
                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-sm font-medium text-white ml-1">Full Name <span className="text-gold">*</span></label>
                                                <Input required value={name} onChange={(e) => setName(e.target.value)} placeholder="John Doe" className="bg-black/30 border-white/10 text-white placeholder:text-white/20 focus:border-gold/50 h-14 rounded-xl px-5 transition-all focus:bg-black/50" />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-medium text-white ml-1">Email <span className="text-gold">*</span></label>
                                                <Input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="john@example.com" className="bg-black/30 border-white/10 text-white placeholder:text-white/20 focus:border-gold/50 h-14 rounded-xl px-5 transition-all focus:bg-black/50" />
                                            </div>
                                        </div>

                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-sm font-medium text-white ml-1">Phone <span className="text-gold">*</span></label>
                                                <Input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+1 (555) 000-0000" className="bg-black/30 border-white/10 text-white placeholder:text-white/20 focus:border-gold/50 h-14 rounded-xl px-5 transition-all focus:bg-black/50" />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-medium text-white ml-1">LinkedIn / Portfolio <span className="text-gold">*</span></label>
                                                <Input required value={linkedin} onChange={(e) => setLinkedin(e.target.value)} placeholder="https://..." className="bg-black/30 border-white/10 text-white placeholder:text-white/20 focus:border-gold/50 h-14 rounded-xl px-5 transition-all focus:bg-black/50" />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-white ml-1">Resume/CV <span className="text-gold">*</span></label>
                                            <label className="block border-2 border-dashed border-white/10 rounded-2xl p-10 text-center bg-white/[0.02] hover:bg-white/[0.05] hover:border-gold/30 transition-all cursor-pointer group">
                                                <input type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={(e) => setCvFile(e.target.files?.[0] || null)} />
                                                <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:bg-gold/10 transition-all duration-300">
                                                    <Upload className={`w-6 h-6 ${cvFile ? "text-gold" : "text-muted-foreground"} group-hover:text-gold transition-colors`} />
                                                </div>
                                                <p className="text-base text-white font-medium mb-1 group-hover:text-gold transition-colors">
                                                    {cvFile ? cvFile.name : "Click to upload or drag and drop"}
                                                </p>
                                                <p className="text-sm text-muted-foreground">PDF, DOC, DOCX up to 10MB</p>
                                            </label>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-white ml-1">Why do you want to join us? <span className="text-gold">*</span></label>
                                            <Textarea required value={coverLetter} onChange={(e) => setCoverLetter(e.target.value)} placeholder="Tell us about yourself..." className="bg-black/30 border-white/10 text-white placeholder:text-white/20 focus:border-gold/50 min-h-[160px] rounded-xl px-5 py-4 transition-all focus:bg-black/50 resize-none" />
                                        </div>

                                        <Button type="submit" disabled={isSubmitting} className="w-full bg-[#e5b941] hover:bg-[#e5b941]/80 disabled:opacity-50 text-black font-bold text-lg h-14 rounded-xl shadow-none hover:shadow-none hover:translate-y-0 transition-all mt-4">
                                            {isSubmitting ? "Submitting..." : "Submit Application"} <ArrowUpRight className="ml-2 w-5 h-5" />
                                        </Button>
                                    </form>
                                </div>
                            </div>
                        </section>
                    </motion.div>

                    {/* Right Column: Sticky Sidebar - Benefits */}
                    <div className="relative">
                        <div className="sticky top-32 space-y-8">


                            {/* Benefits List */}
                            <div className="bg-card-dark border border-white/5 rounded-2xl p-8">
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
                            <div className="bg-card-dark border border-white/5 rounded-2xl p-6">
                                <h4 className="font-semibold text-white mb-2 text-sm">Have Questions?</h4>
                                <p className="text-xs text-muted-foreground mb-4">Contact our recruiting team for more information.</p>
                                <a href="mailto:careers@techfieldsolution.com" className="text-sm text-gold hover:underline">careers@techfieldsolution.com</a>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
