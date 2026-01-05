"use client";

import { useState, useEffect, useRef } from "react";

interface UseCountUpOptions {
    start?: number;
    end: number;
    duration?: number;
    delay?: number;
    suffix?: string;
    prefix?: string;
}

/**
 * Hook for animated count-up effect when element is in view
 */
export function useCountUp({
    start = 0,
    end,
    duration = 2000,
    delay = 0,
    suffix = "",
    prefix = "",
}: UseCountUpOptions) {
    const [count, setCount] = useState(start);
    const [isInView, setIsInView] = useState(false);
    const ref = useRef<HTMLDivElement>(null);
    const hasAnimated = useRef(false);

    // Intersection Observer to detect when element is in view
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !hasAnimated.current) {
                    setIsInView(true);
                    hasAnimated.current = true;
                }
            },
            { threshold: 0.3 }
        );

        const currentRef = ref.current;
        if (currentRef) {
            observer.observe(currentRef);
        }

        return () => {
            if (currentRef) {
                observer.unobserve(currentRef);
            }
        };
    }, []);

    // Animate the count
    useEffect(() => {
        if (!isInView) return;

        const timeout = setTimeout(() => {
            let startTime: number | null = null;
            const step = (timestamp: number) => {
                if (!startTime) startTime = timestamp;
                const progress = Math.min((timestamp - startTime) / duration, 1);

                // Easing function (ease-out)
                const easeOut = 1 - Math.pow(1 - progress, 3);
                const currentCount = Math.floor(start + (end - start) * easeOut);

                setCount(currentCount);

                if (progress < 1) {
                    requestAnimationFrame(step);
                }
            };

            requestAnimationFrame(step);
        }, delay);

        return () => clearTimeout(timeout);
    }, [isInView, start, end, duration, delay]);

    return {
        ref,
        count,
        formattedCount: `${prefix}${count}${suffix}`,
        isInView,
    };
}

export default useCountUp;
