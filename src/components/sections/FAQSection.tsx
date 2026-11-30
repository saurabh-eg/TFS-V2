"use client";

import { useState, useRef } from "react";
import { faqs } from "@/content/faqs";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { Section } from "@/components/layout/Section";
import { Plus, Minus } from "@/components/icons";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// ===========================================
// FAQ Data
// ===========================================

// FAQs live in src/content/faqs.ts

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

            {/* Always in the HTML (collapsed when closed) so search engines read every answer */}
            <motion.div
                initial={false}
                animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                transition={{
                    height: { duration: prefersReducedMotion ? 0.1 : 0.3, ease: [0.16, 1, 0.3, 1] },
                    opacity: { duration: prefersReducedMotion ? 0.1 : 0.2 },
                }}
                className="overflow-hidden"
                aria-hidden={!isOpen}
            >
                <p className="text-read pt-4 text-muted-foreground text-sm md:text-base leading-relaxed">
                    {answer}
                </p>
            </motion.div>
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
    const faqList: FAQType[] = faqs;
    const sectionRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
    const prefersReducedMotion = useReducedMotion();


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
                        {faqList.map((faq, index) => {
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
                        {faqList.map((faq, index) => {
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
