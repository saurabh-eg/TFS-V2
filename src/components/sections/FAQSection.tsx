"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useInView, useScroll, useTransform } from "framer-motion";
import { Section } from "@/components/layout/Section";
import { Plus, Minus } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// ===========================================
// FAQ Data
// ===========================================

const faqData = [
    {
        question: "What services does Tech Field Solution offer?",
        answer:
            "We offer a comprehensive range of digital services including custom software development, web and mobile application development, UI/UX design, cloud solutions, cybersecurity consulting, and ongoing technical support. Our team specializes in creating tailored solutions that align with your business goals.",
    },
    {
        question: "How long does a typical project take to complete?",
        answer:
            "Project timelines vary based on scope and complexity. A simple website might take 4-6 weeks, while complex enterprise applications can take 3-6 months or more. During our discovery phase, we provide detailed timelines and milestones to keep you informed every step of the way.",
    },
    {
        question: "What technologies do you specialize in?",
        answer:
            "Our expertise spans modern technologies including React, Next.js, Node.js, Python, TypeScript, AWS, Azure, and various databases. We continuously update our skills to leverage the latest tools and frameworks that best serve your project needs.",
    },
    {
        question: "Do you provide ongoing support and maintenance?",
        answer:
            "Absolutely! We offer 24/7 support and maintenance packages to ensure your solutions run smoothly. This includes bug fixes, security updates, performance optimization, and feature enhancements as your business grows.",
    },
    {
        question: "How do you ensure project quality and security?",
        answer:
            "We follow industry best practices including code reviews, automated testing, and CI/CD pipelines. For security, we implement encryption, regular audits, and compliance with standards like GDPR and SOC 2 where applicable.",
    },
];

// ===========================================
// FAQ Item Component
// ===========================================

interface FAQItemProps {
    question: string;
    answer: string;
    isOpen: boolean;
    onToggle: () => void;
    index: number;
    prefersReducedMotion: boolean;
}

function FAQItem({
    question,
    answer,
    isOpen,
    onToggle,
    index,
    prefersReducedMotion,
}: FAQItemProps) {
    const itemRef = useRef<HTMLDivElement>(null);

    // Use scroll-based animation for smooth, non-blinking effect
    const { scrollYProgress } = useScroll({
        target: itemRef,
        offset: ["start end", "start 0.7"],
    });

    const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
    const y = useTransform(scrollYProgress, [0, 1], [60, 0]);
    const scale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);

    return (
        <motion.div
            ref={itemRef}
            style={prefersReducedMotion ? {} : { opacity, y, scale }}
            className="bg-transparent rounded-2xl py-3 px-4 transition-all duration-300"
        >
            <button
                onClick={onToggle}
                className="w-full flex items-center justify-between gap-4 text-left group"
                aria-expanded={isOpen}
            >
                <span className="text-base md:text-lg font-medium text-foreground group-hover:text-gold transition-colors duration-300">
                    {question}
                </span>
                <span
                    className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-300 ${isOpen
                        ? "bg-gold border-gold text-background"
                        : "border-white/20 text-foreground group-hover:border-gold group-hover:text-gold"
                        }`}
                >
                    {isOpen ? (
                        <Minus className="w-4 h-4" />
                    ) : (
                        <Plus className="w-4 h-4" />
                    )}
                </span>
            </button>

            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                            height: { duration: prefersReducedMotion ? 0.1 : 0.3, ease: [0.16, 1, 0.3, 1] },
                            opacity: { duration: prefersReducedMotion ? 0.1 : 0.2 },
                        }}
                        className="overflow-hidden"
                    >
                        <p className="pt-4 text-muted-foreground text-sm md:text-base leading-relaxed">
                            {answer}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

// ===========================================
// FAQ Section Component
// ===========================================

interface FAQType {
    _id?: string;
    question: string;
    answer: string;
}

export function FAQSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const [faqList, setFaqList] = useState<FAQType[]>(faqData);
    const sectionRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
    const prefersReducedMotion = useReducedMotion();

    useEffect(() => {
        async function loadFAQs() {
            try {
                const res = await fetch("/api/faqs");
                if (res.ok) {
                    const payload = await res.json();
                    if (payload.success && payload.data?.items?.length > 0) {
                        setFaqList(payload.data.items);
                    }
                }
            } catch (err) {
                console.error("Failed to load FAQs:", err);
            }
        }
        void loadFAQs();
    }, []);

    const handleToggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <Section
            id="faq"
            spacing="md"
            className="relative z-10 bg-background"
        >
            <div ref={sectionRef} className="max-w-6xl mx-auto">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{
                        duration: prefersReducedMotion ? 0.1 : 0.6,
                        ease: [0.16, 1, 0.3, 1],
                    }}
                    className="text-center mb-12"
                >
                    <span className="inline-block text-gold text-sm font-medium tracking-wider uppercase mb-4">
                        FAQ
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground">
                        Frequently Asked{" "}
                        <span className="text-gold">Questions</span>
                    </h2>
                </motion.div>

                {/* FAQ Items Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-0 items-start">
                    {/* Left Column */}
                    <div className="space-y-2 md:space-y-3">
                        {isInView &&
                            faqList.map((faq, index) => {
                                if (index % 2 !== 0) return null;
                                return (
                                    <FAQItem
                                        key={faq._id || index}
                                        question={faq.question}
                                        answer={faq.answer}
                                        isOpen={openIndex === index}
                                        onToggle={() => handleToggle(index)}
                                        index={index}
                                        prefersReducedMotion={prefersReducedMotion}
                                    />
                                );
                            })}
                    </div>

                    {/* Right Column */}
                    <div className="space-y-2 md:space-y-3">
                        {isInView &&
                            faqList.map((faq, index) => {
                                if (index % 2 === 0) return null;
                                return (
                                    <FAQItem
                                        key={faq._id || index}
                                        question={faq.question}
                                        answer={faq.answer}
                                        isOpen={openIndex === index}
                                        onToggle={() => handleToggle(index)}
                                        index={index}
                                        prefersReducedMotion={prefersReducedMotion}
                                    />
                                );
                            })}
                    </div>
                </div>
            </div>
        </Section>
    );
}

export default FAQSection;
