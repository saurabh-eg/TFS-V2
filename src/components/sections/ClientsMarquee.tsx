"use client";

import { useReducedMotion } from "@/hooks/useReducedMotion";

// ===========================================
// Client Data
// ===========================================

const clients = [
    { name: "DayTourGuides", logo: "DayTourGuides" },
    { name: "SemesterExam.com", logo: "SemesterExam.com" },
    { name: "EruditeEducare LLC", logo: "EruditeEducare LLC" },
    { name: "WorkSani", logo: "WorkSani" },
    { name: "FlatMate", logo: "FlatMate" },
    { name: "Doctor Help", logo: "Doctor Help" },
    { name: "Chemistry JEE Classes", logo: "Chemistry JEE Classes" },
    { name: "Tour Hub", logo: "Tour Hub" },
    { name: "TaskSync", logo: "TaskSync" },
    { name: "Go Food", logo: "Go Food" },
];

// ===========================================
// Clients Marquee Component
// ===========================================

export function ClientsMarquee() {
    const prefersReducedMotion = useReducedMotion();

    return (
        <section className="relative pt-12 md:pt-14 pb-6 bg-background overflow-hidden">
            {/* Section Header */}
            <div className="text-center mb-12">
                <p className="text-lg md:text-xl text-muted-foreground">
                    Trusted by{" "}
                    <span className="text-accent font-semibold">20+</span>{" "}
                    Companies We've Proudly Served
                </p>
            </div>

            {/* Marquee Container */}
            <div className="relative">
                {/* Fade edges */}
                <div className="absolute left-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

                {/* Scrolling Track */}
                <div
                    className="flex gap-6"
                    style={{
                        animation: prefersReducedMotion ? "none" : "marquee 30s linear infinite",
                    }}
                >
                    {/* First set of logos */}
                    {clients.map((client, index) => (
                        <ClientCard key={`first-${index}`} name={client.name} />
                    ))}
                    {/* Duplicate for seamless loop */}
                    {clients.map((client, index) => (
                        <ClientCard key={`second-${index}`} name={client.name} />
                    ))}
                </div>
            </div>
        </section>
    );
}

// ===========================================
// Client Card Component
// ===========================================

interface ClientCardProps {
    name: string;
}

function ClientCard({ name }: ClientCardProps) {
    return (
        <div className="flex-shrink-0 w-40 md:w-48 h-20 md:h-24 bg-secondary rounded-2xl flex items-center justify-center border border-white/5 transition-colors duration-300 hover:border-accent/30">
            <span className="text-muted-foreground font-medium text-sm md:text-base tracking-wide">
                {name}
            </span>
        </div>
    );
}

export default ClientsMarquee;
