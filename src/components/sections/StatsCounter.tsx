"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// ===========================================
// Stats Data
// ===========================================

const stats = [
    { value: 150, suffix: "+", label: "Projects Completed" },
    { value: 50, suffix: "+", label: "Happy Clients" },
    { value: 5, suffix: "+", label: "Years Experience" },
    { value: 99, suffix: "%", label: "Client Satisfaction" },
];

// ===========================================
// Counter Hook (inline for simplicity)
// ===========================================

function useCounter(end: number, duration: number, isInView: boolean, prefersReducedMotion: boolean) {
    const [count, setCount] = useState(0);
    const hasAnimated = useRef(false);

    useEffect(() => {
        if (!isInView || hasAnimated.current || prefersReducedMotion) {
            if (prefersReducedMotion) setCount(end);
            return;
        }

        hasAnimated.current = true;
        let startTime: number | null = null;

        const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(end * easeOut));

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }, [isInView, end, duration, prefersReducedMotion]);

    return count;
}

// ===========================================
// Stats Counter Component
// ===========================================

export function StatsCounter() {
    const containerRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(containerRef, { once: true, amount: 0.5 });
    const prefersReducedMotion = useReducedMotion();

    return (
        <div
            ref={containerRef}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mt-16 pt-12 border-t border-white/10"
        >
            {stats.map((stat, index) => (
                <StatItem
                    key={stat.label}
                    stat={stat}
                    index={index}
                    isInView={isInView}
                    prefersReducedMotion={prefersReducedMotion}
                />
            ))}
        </div>
    );
}

// ===========================================
// Stat Item Component
// ===========================================

interface StatItemProps {
    stat: (typeof stats)[0];
    index: number;
    isInView: boolean;
    prefersReducedMotion: boolean;
}

function StatItem({ stat, index, isInView, prefersReducedMotion }: StatItemProps) {
    const count = useCounter(stat.value, 2000, isInView, prefersReducedMotion);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{
                duration: prefersReducedMotion ? 0.1 : 0.5,
                delay: prefersReducedMotion ? 0 : index * 0.1,
                ease: [0.16, 1, 0.3, 1],
            }}
            className="text-center"
        >
            <div className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-accent mb-2">
                {count}
                <span>{stat.suffix}</span>
            </div>
            <div className="text-sm md:text-base text-muted-foreground">{stat.label}</div>
        </motion.div>
    );
}

export default StatsCounter;
