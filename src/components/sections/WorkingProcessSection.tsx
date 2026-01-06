"use client";

import { motion, useInView, useScroll, useTransform, type Variants } from "framer-motion";
import { useRef } from "react";
import { Section } from "@/components/layout/Section";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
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

// ===========================================
// Process Step Component with Scroll Detection
// ===========================================

interface ProcessStepProps {
    step: (typeof processSteps)[0];
    index: number;
    prefersReducedMotion: boolean;
    isActive: boolean;
}

function ProcessStep({ step, index, prefersReducedMotion, isActive }: ProcessStepProps) {
    const stepRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(stepRef, {
        once: false,
        amount: 0.3,
        margin: "-50px 0px -50px 0px"
    });

    // Dot is filled when it's in view
    const isFilled = isInView || isActive;

    return (
        <motion.div
            ref={stepRef}
            initial={{ opacity: 0, x: 40 }}
            animate={{
                opacity: isInView ? 1 : 0.3,
                x: isInView ? 0 : 40,
            }}
            transition={{
                duration: prefersReducedMotion ? 0.1 : 0.6,
                ease: [0.16, 1, 0.3, 1],
            }}
            className="relative flex items-center gap-6"
        >
            {/* Number Circle - fills when in view, centered with card */}
            <motion.div
                className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm z-10 border-2"
                animate={{
                    backgroundColor: isFilled ? "var(--color-accent)" : "transparent",
                    borderColor: isFilled ? "var(--color-accent)" : "rgba(255,255,255,0.2)",
                    color: isFilled ? "#050505" : "#f6f7f7",
                }}
                transition={{
                    duration: 0.5,
                    ease: [0.16, 1, 0.3, 1],
                }}
            >
                {step.number}.
            </motion.div>

            {/* Content Card - appears with scroll */}
            <motion.div
                className="group flex-1 bg-[var(--color-card-dark)] rounded-xl p-6 border border-white/5 hover:border-[var(--color-gold)]/30"
                animate={{
                    opacity: isInView ? 1 : 0.4,
                    scale: isInView ? 1 : 0.95,
                    y: isInView ? 0 : 10,
                }}
                transition={{
                    duration: prefersReducedMotion ? 0.1 : 0.5,
                    ease: [0.16, 1, 0.3, 1],
                    delay: 0.1,
                }}
            >
                <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground mb-4 transition-colors duration-300 group-hover:!text-gold">
                    {step.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                    {step.description}
                </p>
            </motion.div>
        </motion.div>
    );
}

// ===========================================
// Working Process Section Component
// ===========================================

export function WorkingProcessSection() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const stepsContainerRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
    const prefersReducedMotion = useReducedMotion();

    // Scroll progress for the line animation
    const { scrollYProgress } = useScroll({
        target: stepsContainerRef,
        offset: ["start center", "end center"]
    });

    // Transform scroll progress to line height
    const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    return (
        <Section id="process" spacing="sm" background="secondary">
            <div
                ref={sectionRef}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center"
            >
                {/* Left Column - Content with staggered animations */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={{
                        hidden: { opacity: 0 },
                        visible: {
                            opacity: 1,
                            transition: {
                                staggerChildren: prefersReducedMotion ? 0 : 0.15,
                                delayChildren: 0.1,
                            },
                        },
                    }}
                    className="lg:col-span-5"
                >
                    {/* Eyebrow */}
                    <motion.span
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: {
                                opacity: 1,
                                y: 0,
                                transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
                            },
                        }}
                        className="inline-block text-[var(--color-gold)] text-sm font-medium tracking-wider uppercase mb-4"
                    >
                        // Our Working Process
                    </motion.span>

                    {/* Title with word-by-word wave animation */}
                    <motion.h2
                        variants={{
                            hidden: {},
                            visible: {
                                transition: {
                                    staggerChildren: 0.05,
                                },
                            },
                        }}
                        className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6 leading-tight"
                    >
                        {["Turning", "Your", "Business", "Goals", "Into", "Seamless", "Digital"].map((word, i) => (
                            <motion.span
                                key={i}
                                variants={{
                                    hidden: {
                                        opacity: 0,
                                        y: 40,
                                        rotateX: -90,
                                    },
                                    visible: {
                                        opacity: 1,
                                        y: 0,
                                        rotateX: 0,
                                        transition: {
                                            duration: 0.6,
                                            ease: [0.16, 1, 0.3, 1],
                                        }
                                    },
                                }}
                                className="inline-block mr-[0.3em]"
                                style={{ transformOrigin: "bottom" }}
                            >
                                {word}
                            </motion.span>
                        ))}{" "}
                        <motion.span
                            variants={{
                                hidden: {
                                    opacity: 0,
                                    y: 40,
                                    rotateX: -90,
                                },
                                visible: {
                                    opacity: 1,
                                    y: 0,
                                    rotateX: 0,
                                    transition: {
                                        duration: 0.6,
                                        ease: [0.16, 1, 0.3, 1],
                                        delay: 0.35,
                                    }
                                },
                            }}
                            className="inline-block text-[var(--color-gold)]"
                            style={{ transformOrigin: "bottom" }}
                        >
                            IT Solutions
                        </motion.span>
                    </motion.h2>

                    {/* Description */}
                    <motion.p
                        variants={{
                            hidden: { opacity: 0, y: 25 },
                            visible: {
                                opacity: 1,
                                y: 0,
                                transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
                            },
                        }}
                        className="text-muted-foreground text-base md:text-lg leading-relaxed mb-8"
                    >
                        We follow a proven methodology to deliver exceptional results. Our
                        streamlined process ensures transparency, efficiency, and success at
                        every stage of your project.
                    </motion.p>

                    {/* CTA Button - Hero style */}
                    <motion.div
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: {
                                opacity: 1,
                                y: 0,
                                transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
                            },
                        }}
                        className="mt-8 lg:mt-16"
                    >
                        <Link
                            href="/contact"
                            className="group inline-flex items-center relative"
                        >
                            {/* Orange Pill Background */}
                            <span className="absolute inset-0 bg-accent rounded-full" />
                            {/* Text - turns white on hover */}
                            <span className="relative z-30 pl-14 md:pl-16 pr-6 md:pr-8 py-3 md:py-4 text-background font-semibold text-sm md:text-base transition-all duration-300 group-hover:text-foreground group-hover:scale-[1.02] group-hover:-translate-x-3">
                                Get Started
                            </span>
                            {/* Dark Arrow - expands from LEFT to right, arrow stays on right */}
                            <span className="absolute left-0 top-0 bottom-0 z-20 w-12 md:w-14 bg-background rounded-full flex items-center justify-end pr-3 border-2 border-accent transition-all duration-500 ease-out group-hover:w-[calc(100%-4px)] group-hover:right-[2px]">
                                <ArrowUpRight className="w-5 h-5 text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </span>
                        </Link>
                    </motion.div>
                </motion.div>

                {/* Right Column - Process Steps */}
                <motion.div
                    variants={prefersReducedMotion ? {} : containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="relative lg:col-span-7 pt-8 lg:pt-16"
                >
                    {/* Vertical Connecting Line - from top of first card to bottom of last card */}
                    <div className="absolute left-6 top-[4rem] bottom-0 w-0.5 hidden md:block overflow-hidden">
                        {/* Background dashed line */}
                        <div
                            className="absolute inset-0 opacity-30"
                            style={{
                                background:
                                    "repeating-linear-gradient(to bottom, rgba(255,255,255,0.3) 0, rgba(255,255,255,0.3) 8px, transparent 8px, transparent 16px)",
                            }}
                        />
                        {/* Animated fill line */}
                        <motion.div
                            className="absolute top-0 left-0 w-full bg-[var(--color-accent)] origin-top"
                            style={{
                                height: lineHeight,
                            }}
                        />
                    </div>

                    {/* Process Steps */}
                    <div ref={stepsContainerRef} className="space-y-6">
                        {processSteps.map((step, index) => (
                            <ProcessStep
                                key={step.number}
                                step={step}
                                index={index}
                                prefersReducedMotion={prefersReducedMotion}
                                isActive={false}
                            />
                        ))}
                    </div>
                </motion.div>
            </div>
        </Section>
    );
}

export default WorkingProcessSection;
