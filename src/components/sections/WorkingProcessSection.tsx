"use client";

import { motion, useInView, type Variants } from "framer-motion";
import { useRef } from "react";
import { Section } from "@/components/layout/Section";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// ===========================================
// Process Steps Data
// ===========================================

const processSteps = [
    {
        number: "01",
        title: "Deep Discovery & Planning",
        description:
            "We begin by understanding your business goals, target audience, and technical requirements to create a comprehensive project roadmap.",
    },
    {
        number: "02",
        title: "Development & Implementation",
        description:
            "Our expert team brings your vision to life using cutting-edge technologies and agile development methodologies for optimal results.",
    },
    {
        number: "03",
        title: "Optimization & Support",
        description:
            "We ensure your solution performs flawlessly with ongoing optimization, monitoring, and dedicated 24/7 support services.",
    },
];

// ===========================================
// Animation Variants
// ===========================================

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2,
            delayChildren: 0.1,
        },
    },
};

const stepVariants: Variants = {
    hidden: { opacity: 0, x: 30 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
};

const lineVariants: Variants = {
    hidden: { scaleY: 0 },
    visible: {
        scaleY: 1,
        transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 },
    },
};

// ===========================================
// Working Process Section Component
// ===========================================

export function WorkingProcessSection() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
    const prefersReducedMotion = useReducedMotion();

    return (
        <Section id="process" spacing="lg" background="secondary">
            <div
                ref={sectionRef}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center"
            >
                {/* Left Column - Content */}
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
                    transition={{
                        duration: prefersReducedMotion ? 0.1 : 0.7,
                        ease: [0.16, 1, 0.3, 1],
                    }}
                    className="lg:col-span-5"
                >
                    {/* Eyebrow */}
                    <span className="inline-block text-[var(--color-teal)] text-sm font-medium tracking-wider uppercase mb-4">
            // Our Working Process
                    </span>

                    {/* Title */}
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6 leading-tight">
                        Turning Your Business Goals Into Seamless Digital{" "}
                        <span className="text-[var(--color-teal)]">IT Solutions</span>
                    </h2>

                    {/* Description */}
                    <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-8">
                        We follow a proven methodology to deliver exceptional results. Our
                        streamlined process ensures transparency, efficiency, and success at
                        every stage of your project.
                    </p>

                    {/* CTA Button */}
                    <Button asChild size="lg">
                        <Link href="/contact" className="group">
                            Get Started
                            <motion.span
                                className="inline-block ml-1"
                                whileHover={{ x: 2, y: -2 }}
                                transition={{ duration: 0.2 }}
                            >
                                <ArrowUpRight className="w-4 h-4" />
                            </motion.span>
                        </Link>
                    </Button>
                </motion.div>

                {/* Right Column - Process Steps */}
                <motion.div
                    variants={prefersReducedMotion ? {} : containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="relative lg:col-span-7"
                >
                    {/* Vertical Connecting Line */}
                    <motion.div
                        variants={prefersReducedMotion ? {} : lineVariants}
                        className="absolute left-6 top-10 bottom-10 w-0.5 bg-[var(--color-teal)]/30 origin-top hidden md:block"
                        style={{
                            background:
                                "repeating-linear-gradient(to bottom, var(--color-teal) 0, var(--color-teal) 8px, transparent 8px, transparent 16px)",
                        }}
                    />

                    {/* Process Steps */}
                    <div className="space-y-6">
                        {processSteps.map((step, index) => (
                            <motion.div
                                key={step.number}
                                variants={prefersReducedMotion ? {} : stepVariants}
                                className="relative flex gap-6"
                            >
                                {/* Number Circle */}
                                <div
                                    className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm z-10 ${index === 0
                                        ? "bg-[var(--color-teal)] text-background"
                                        : "bg-white/10 text-foreground border border-white/20"
                                        }`}
                                >
                                    {step.number}.
                                </div>

                                {/* Content Card */}
                                <div className="flex-1 bg-background/50 backdrop-blur-sm rounded-xl p-6 border border-white/5 hover:border-[var(--color-teal)]/30 transition-colors duration-300">
                                    <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground mb-2">
                                        {step.title}
                                    </h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed">
                                        {step.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </Section>
    );
}

export default WorkingProcessSection;
