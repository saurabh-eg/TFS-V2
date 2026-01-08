import { useReducedMotion } from "@/hooks/useReducedMotion";

interface TextMarqueeProps {
    items: string[];
    speed?: number;
    className?: string;
}

export function TextMarquee({ items, speed = 80, className = "" }: TextMarqueeProps) {
    const prefersReducedMotion = useReducedMotion();

    // Use single set of items, rendered twice for seamless loop structure
    const marqueeContent = (
        <div
            className="flex shrink-0 min-w-full items-center gap-16 whitespace-nowrap pr-16"
            style={{
                animation: prefersReducedMotion ? "none" : `marquee ${speed}s linear infinite`,
            }}
        >
            {items.map((item, index) => (
                <div
                    key={`${item}-${index}`}
                    className="flex items-center gap-16"
                >
                    <span className="text-5xl md:text-7xl font-heading font-black text-white/50 uppercase tracking-tight hover:text-gold transition-colors duration-300 cursor-default">
                        {item}
                    </span>
                    <div className="w-24 h-24 flex items-center justify-center shrink-0">
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            className="w-16 h-16 text-accent"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            {/* Outer Halo - 8 points (Two squares) - Counter Clockwise */}
                            <g style={{
                                transformOrigin: "12px 12px",
                                animation: prefersReducedMotion ? "none" : "spin-reverse 12s linear infinite"
                            }}>
                                <rect x="11.5" y="2" width="1" height="20" rx="0.5" fill="currentColor" opacity="0.5" />
                                <rect x="11.5" y="2" width="1" height="20" rx="0.5" transform="rotate(45 12 12)" fill="currentColor" opacity="0.5" />
                                <rect x="11.5" y="2" width="1" height="20" rx="0.5" transform="rotate(90 12 12)" fill="currentColor" opacity="0.5" />
                                <rect x="11.5" y="2" width="1" height="20" rx="0.5" transform="rotate(135 12 12)" fill="currentColor" opacity="0.5" />
                            </g>

                            {/* Inner North Star - 4 points - Clockwise */}
                            <path
                                d="M12 4L14 10H20L15 14L17 20L12 16L7 20L9 14L4 10H10L12 4Z"
                                fill="currentColor"
                                style={{
                                    transformOrigin: "12px 12px",
                                    animation: prefersReducedMotion ? "none" : "spin 6s linear infinite"
                                }}
                            />

                            {/* Core Center Dot */}
                            <circle cx="12" cy="12" r="1" fill="white" />
                        </svg>
                    </div>
                </div>
            ))}
        </div>
    );

    return (
        <section className={`relative py-16 bg-background overflow-hidden border-y border-white/5 ${className}`}>
            <div className="flex">
                {marqueeContent}
                {marqueeContent}
            </div>

            {/* Left Fade Overlay */}
            <div className="pointer-events-none absolute left-0 top-0 h-full w-24 bg-linear-to-r from-background to-transparent z-10" />

            {/* Right Fade Overlay */}
            <div className="pointer-events-none absolute right-0 top-0 h-full w-24 bg-linear-to-l from-background to-transparent z-10" />

            <style jsx>{`
        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-100%);
          }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
      `}</style>
        </section>
    );
}

export default TextMarquee;
