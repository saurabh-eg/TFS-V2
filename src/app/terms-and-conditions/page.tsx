import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "@/components/icons";

export const metadata: Metadata = {
    title: "Terms and Conditions",
    description: "Read the terms and conditions governing the use of Tech Field Solution services.",
    alternates: {
        canonical: "https://www.techfieldsolution.com/terms-and-conditions",
    },
};

const sections = [
    {
        title: "Acceptance of Terms",
        content:
            "By accessing and using services provided by Tech Field Solution, you agree to be bound by these Terms and Conditions. If you do not agree, please do not use our services.",
    },
    {
        title: "Services",
        content:
            "We provide digital technology and software services including web development, mobile app development, AI solutions, digital marketing, cloud services, and IT consulting.",
    },
    {
        title: "Client Responsibilities",
        content:
            "You agree to provide accurate information, respond to requests promptly, make payments on schedule, review deliverables in a timely manner, and ensure you have rights to any content you provide.",
    },
    {
        title: "Intellectual Property",
        content:
            "Upon full payment, you own rights to final deliverables created for your project, except for pre-existing materials, third-party components, open-source software, and our proprietary tools and methodologies.",
    },
    {
        title: "Payment Terms",
        content:
            "A deposit is required before project commencement. Milestone payments follow your project agreement. Final payment is due upon completion. Late payments may incur additional fees.",
    },
    {
        title: "Confidentiality",
        content:
            "Both parties agree to keep confidential any proprietary information shared during the project, including business strategies, technical specifications, and customer data.",
    },
    {
        title: "Limitation of Liability",
        content:
            "We shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from the use or inability to use our services.",
    },
    {
        title: "Termination",
        content:
            "Either party may terminate with written notice. Upon termination, you shall pay for all work completed. We reserve the right to retain work until payment is received.",
    },
    {
        title: "Governing Law",
        content:
            "These Terms shall be governed by the laws of India. Disputes shall be subject to the exclusive jurisdiction of courts in Kolkata, West Bengal.",
    },
];

export default function TermsAndConditionsPage() {
    return (
        <div className="min-h-screen bg-[#050505]">
            {/* Header */}
            <section className="pt-32 pb-16 px-6">
                <div className="max-w-3xl mx-auto">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-[#999996] hover:text-[#EB7416] transition-colors mb-12 text-sm"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to home
                    </Link>
                    <div className="w-12 h-1 bg-[#e5b941] mb-6" />
                    <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4 font-heading tracking-tight">
                        Terms & Conditions
                    </h1>
                    <p className="text-[#999996]">
                        Last updated: January 2026
                    </p>
                </div>
            </section>

            {/* Content */}
            <section className="pb-24 px-6">
                <div className="max-w-3xl mx-auto">
                    <p className="text-read text-[#bcbdb9] text-lg leading-relaxed mb-12">
                        Please read these terms carefully before using our services.
                    </p>

                    <div className="space-y-4">
                        {sections.map((section, index) => (
                            <div
                                key={section.title}
                                className="p-6 bg-[#0a0a0a] border border-[#282926] rounded-xl hover:border-[#EB7416]/30 transition-colors"
                            >
                                <div className="flex gap-5">
                                    <span className="shrink-0 w-8 h-8 flex items-center justify-center text-sm font-mono text-black bg-[#EB7416] rounded-full font-semibold">
                                        {index + 1}
                                    </span>
                                    <div className="flex-1 pt-0.5">
                                        <h2 className="text-base font-semibold text-white mb-3">
                                            {section.title}
                                        </h2>
                                        <p className="text-read text-[#bcbdb9] leading-relaxed text-sm">
                                            {section.content}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Contact */}
                    <div className="mt-16 p-8 bg-[#0a0a0a] border border-[#282926] rounded-xl">
                        <h2 className="text-lg font-semibold text-white mb-4">Contact</h2>
                        <p className="text-[#bcbdb9] mb-6">
                            For questions about these Terms, reach out to us:
                        </p>
                        <div className="space-y-2 text-[#999996]">
                            <p>
                                <span className="text-[#e5b941]">Email:</span>{" "}
                                <a href="mailto:legal@techfieldsolution.com" className="hover:text-[#EB7416] transition-colors">
                                    legal@techfieldsolution.com
                                </a>
                            </p>
                            <p>
                                <span className="text-[#e5b941]">Phone:</span>{" "}
                                +91 6290218436
                            </p>
                            <p>
                                <span className="text-[#e5b941]">Address:</span>{" "}
                                Techno City, Garia, Kolkata 700152
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
