"use client";

import { useReducedMotion } from "@/hooks/useReducedMotion";

interface TextMarqueeProps {
    items: string[];
    speed?: number;
    className?: string;
}

export function TextMarquee({ items, speed = 30, className = "" }: TextMarqueeProps) {
    const prefersReducedMotion = useReducedMotion();

    // Double the items for seamless loop
    const displayItems = [...items, ...items];

    return (
        <section className={`relative py-12 bg-background overflow-hidden border-y border-white/5 ${className}`}>
            <div className="relative">
                {/* Scrolling Track */}
                <div
                    className="flex whitespace-nowrap gap-12"
                    style={{
                        animation: prefersReducedMotion ? "none" : `marquee ${speed}s linear infinite`,
                    }}
                >
                    {displayItems.map((item, index) => (
                        <div
                            key={`${item}-${index}`}
                            className="flex items-center gap-12"
                        >
                            <span className="text-4xl md:text-6xl font-heading font-bold text-transparent border-text-accent opacity-20 hover:opacity-50 transition-opacity duration-300 uppercase tracking-tighter">
                                {item}
                            </span>
                            <div className="w-3 h-3 rounded-full bg-accent" />
                        </div>
                    ))}
                </div>
            </div>

            <style jsx>{`
        .border-text-accent {
          -webkit-text-stroke: 1px var(--color-accent, #d3ed31);
        }
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
        </section>
    );
}

export default TextMarquee;
