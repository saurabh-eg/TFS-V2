"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useInView } from "framer-motion";

// ===========================================
// Stats Data
// ===========================================

const stats = [
    {
        value: 150,
        suffix: "+",
        label: "Projects Completed",
    },
    {
        value: 98,
        suffix: "%",
        label: "Client Satisfaction",
    },
    {
        value: 12,
        suffix: "+",
        label: "Years Experience",
    },
    {
        value: 50,
        suffix: "+",
        label: "Team Members",
    },
];

// ===========================================
// Animated Counter Hook
// ===========================================

function useCountUp(end: number, duration = 2000) {
    const [count, setCount] = useState(0);
    const [hasStarted, setHasStarted] = useState(false);
    const [currentEnd, setCurrentEnd] = useState(end);

    useEffect(() => {
        if (end !== currentEnd) {
            setCurrentEnd(end);
            setCount(0);
            setHasStarted(false);
        }
    }, [end, currentEnd]);

    const start = () => {
        if (hasStarted) return;
        setHasStarted(true);

        const startTime = performance.now();
        const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Easing: easeOutExpo
            const easeOutExpo = 1 - Math.pow(2, -10 * progress);
            setCount(Math.floor(end * easeOutExpo));

            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                setCount(end);
            }
        };

        requestAnimationFrame(animate);
    };

    return { count, start, hasStarted };
}

// ===========================================
// Stat Item Component
// ===========================================

interface StatItemProps {
    stat: (typeof stats)[0];
    index: number;
    prefersReducedMotion: boolean;
}

function StatItem({ stat, index, prefersReducedMotion }: StatItemProps) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, amount: 0.5 });
    const { count, start, hasStarted } = useCountUp(stat.value, 2000);

    useEffect(() => {
        if (isInView && !hasStarted && !prefersReducedMotion) {
            start();
        } else if (prefersReducedMotion) {
            // Immediately show final value
        }
    }, [isInView, hasStarted, prefersReducedMotion, start]);

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
                duration: prefersReducedMotion ? 0.1 : 0.6,
                delay: index * 0.1,
                ease: [0.16, 1, 0.3, 1],
            }}
            className="text-center"
        >
            {/* Value */}
            <div className="flex items-baseline justify-center gap-1 mb-3">
                <span className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-foreground">
                    {prefersReducedMotion ? stat.value : count}
                </span>
                <span className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-accent">
                    {stat.suffix}
                </span>
            </div>
            {/* Label */}
            <p className="text-muted-foreground text-sm md:text-base font-medium uppercase tracking-wider">
                {stat.label}
            </p>
        </motion.div>
    );
}

// ===========================================
// Stats Section Component
// ===========================================

export function StatsSection() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const prefersReducedMotion = useReducedMotion();
    const [statsList, setStatsList] = useState(stats);

    useEffect(() => {
        async function fetchStats() {
            try {
                const res = await fetch("/api/settings");
                if (res.ok) {
                    const payload = await res.json();
                    if (payload.success && payload.data) {
                        const data = payload.data;
                        setStatsList([
                            {
                                value: Number(data.statsProjects ?? 150),
                                suffix: "+",
                                label: "Projects Completed",
                            },
                            {
                                value: Number(data.statsSatisfaction ?? 98),
                                suffix: "%",
                                label: "Client Satisfaction",
                            },
                            {
                                value: Number(data.statsExperience ?? 12),
                                suffix: "+",
                                label: "Years Experience",
                            },
                            {
                                value: Number(data.statsTeam ?? 50),
                                suffix: "+",
                                label: "Team Members",
                            },
                        ]);
                    }
                }
            } catch (err) {
                console.error("Failed to fetch dynamic stats:", err);
            }
        }
        void fetchStats();
    }, []);

    // Parallax effect for background
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    });

    // Background moves slower than content (parallax)
    const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

    // Fade out as section ends (for smooth transition)
    const fadeOut = useTransform(scrollYProgress, [0.7, 1], [1, 0.3]);

    return (
        <section
            ref={sectionRef}
            className="relative overflow-hidden py-12 md:py-16 lg:py-20"
        >
            {/* Parallax Background Image */}
            <motion.div
                className="absolute inset-0 w-full h-[130%] -top-[15%]"
                style={{ y: prefersReducedMotion ? 0 : backgroundY }}
            >
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{
                        backgroundImage: "url('/images/stats-bg.png')",
                    }}
                />
                {/* Dark overlay for text readability */}
                <div className="absolute inset-0 bg-background/70" />
            </motion.div>


            {/* Content */}
            <div className="relative z-10 w-full max-w-330 mx-auto px-6 md:px-12 xl:px-16">
                {/* Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
                    {statsList.map((stat, index) => (
                        <StatItem
                            key={stat.label}
                            stat={stat}
                            index={index}
                            prefersReducedMotion={prefersReducedMotion}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
