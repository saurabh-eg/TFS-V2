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
        <section className={`relative py-16 bg-background overflow-hidden border-y border-white/5 ${className}`}>
            <div className="relative">
                {/* Scrolling Track */}
                <div
                    className="flex whitespace-nowrap gap-16"
                    style={{
                        animation: prefersReducedMotion ? "none" : `marquee ${speed}s linear infinite`,
                    }}
                >
                    {displayItems.map((item, index) => (
                        <div
                            key={`${item}-${index}`}
                            className="flex items-center gap-16"
                        >
                            <span className="text-5xl md:text-7xl font-heading font-black text-white/50 uppercase tracking-tight">
                                {item}
                            </span>
                            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center border border-white/10 shrink-0">
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    className="w-10 h-10 text-accent"
                                    style={{
                                        animation: prefersReducedMotion ? "none" : "spin-reverse 4s linear infinite"
                                    }}
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    {/* Custom 6-arm thick asterisk */}
                                    <rect x="11" y="2" width="2" height="20" rx="1" />
                                    <rect x="11" y="2" width="2" height="20" rx="1" transform="rotate(60 12 12)" />
                                    <rect x="11" y="2" width="2" height="20" rx="1" transform="rotate(120 12 12)" />
                                </svg>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @keyframes spin-reverse {
          from {
            transform: rotate(360deg);
          }
          to {
            transform: rotate(0deg);
          }
        }
      `}</style>
        </section>
    );
}

export default TextMarquee;
