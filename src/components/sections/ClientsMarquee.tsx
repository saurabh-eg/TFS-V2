"use client";

import { motion } from "framer-motion";
import {
    Home,
    Atom,
    Repeat,
    Landmark,
    Sigma,
    GraduationCap,
    type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// ===========================================
// Client Data
// ===========================================

const clients = [
    { name: "Concept of Mathematics", icon: Sigma },
    { name: "Chemistry Jee Classes", icon: Atom },
    { name: "Visit Temple", icon: Landmark },
    // Hosted locally: the old Cloudinary copy returns 401.
    { name: "SemesterExam.com", imageLogo: "/images/clients/semester-exam-logo.webp" },
    // eruditeeducare.com blocks cross-site image loads (Cross-Origin-Resource-Policy: same-origin);
    // swap the icon for a local copy of their logo once we have the file.
    { name: "EruditeEducare LLC", icon: GraduationCap },
    { name: "Day Tour Guides", imageLogo: "https://res.cloudinary.com/dbvmdhdjl/image/upload/v1781183905/Screenshot_2026-05-26_015112_mlmguv.png" },
    { name: "WorkSani", imageLogo: "https://res.cloudinary.com/dbvmdhdjl/image/upload/v1781185447/Screenshot_2026-05-26_012047_g5fwke.png" },
    { name: "Doctor Help", imageLogo: "https://res.cloudinary.com/dbvmdhdjl/image/upload/v1781184551/Screenshot_2026-06-11_185838_owqtxp.png" },
    { name: "FlatMate", icon: Home },
    { name: "TaskSync", icon: Repeat },
];

// ===========================================
// Clients Marquee Component
// ===========================================

export function ClientsMarquee() {
    const prefersReducedMotion = useReducedMotion();

    return (
        <section className="relative pt-16 pb-8 bg-background overflow-hidden border-t border-white/5">
            {/* Section Header */}
            <div className="text-center mb-16 relative z-10">
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-lg md:text-xl text-muted-foreground/80 font-medium tracking-tight"
                >
                    Trusted by{" "}
                    <span className="text-foreground font-heading font-black italic tracking-tighter">20+</span>{" "}
                    Companies We&apos;ve Proudly Served
                </motion.p>
                <div className="h-1 w-24 bg-accent mx-auto mt-4" />
            </div>

            {/* Marquee Container */}
            <div className="relative">
                {/* Fade edges */}
                <div className="absolute left-0 top-0 bottom-0 w-32 md:w-64 bg-linear-to-r from-background via-background/80 to-transparent z-10 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-32 md:w-64 bg-linear-to-l from-background via-background/80 to-transparent z-10 pointer-events-none" />

                {/* Scrolling Track */}
                <div
                     className="flex w-max flex-nowrap"
                     style={{
                         animation: prefersReducedMotion ? "none" : "marquee 50s linear infinite",
                     }}
                >
                     {/* First set of logos */}
                     <div className="flex gap-12 md:gap-24 items-center shrink-0 pr-12 md:pr-24">
                         {clients.map((client, index) => (
                             <ClientLogo key={`first-${index}`} client={client} />
                         ))}
                     </div>
                     {/* Duplicate for seamless loop */}
                     <div className="flex gap-12 md:gap-24 items-center shrink-0 pr-12 md:pr-24">
                         {clients.map((client, index) => (
                             <ClientLogo key={`second-${index}`} client={client} />
                         ))}
                     </div>
                </div>
            </div>

            <style jsx global>{`
                @keyframes marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
            `}</style>
        </section>
    );
}

// ===========================================
// Client Logo Component
// ===========================================

interface ClientLogoProps {
    client: {
        name: string;
        icon?: LucideIcon;
        imageLogo?: string;
    };
}

function ClientLogo({ client }: ClientLogoProps) {
    const Icon = client.icon;

    return (
        <motion.div
            className="shrink-0 flex items-center gap-3 group px-4 py-2 cursor-pointer grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
            whileHover={{ scale: 1.05 }}
        >
            <div className="p-2 rounded-lg bg-white/5 group-hover:bg-white/10 transition-colors text-muted-foreground group-hover:text-gold flex items-center justify-center">
                {client.imageLogo ? (
                    <div className="relative w-8 h-8 md:w-10 md:h-10">
                        <Image
                            src={client.imageLogo}
                            alt={client.name}
                            fill
                            sizes="40px"
                            className="object-contain"
                        />
                    </div>
                ) : Icon ? (
                    <Icon size={24} className="md:w-7 md:h-7" />
                ) : null}
            </div>
            <span className="text-foreground font-heading font-bold text-lg md:text-xl tracking-tighter whitespace-nowrap group-hover:text-gold transition-colors duration-300">
                {client.name}
            </span>
        </motion.div>
    );
}

export default ClientsMarquee;
