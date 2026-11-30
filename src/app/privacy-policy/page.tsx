import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "@/components/icons";

export const metadata: Metadata = {
    title: "Privacy Policy",
    description: "Learn how Tech Field Solution collects, uses, and protects your personal information.",
    alternates: {
        canonical: "https://www.techfieldsolution.com/privacy-policy",
    },
};

const sections = [
    {
        title: "Information We Collect",
        content: [
            "We collect information you provide directly, such as when you create an account, request services, or contact us.",
            "This includes: name, email, phone number, company details, project requirements, and payment information.",
        ],
    },
    {
        title: "How We Use Your Information",
        content: [
            "To provide, maintain, and improve our services",
            "To process transactions and send related information",
            "To send technical notices, updates, and support messages",
            "To respond to your comments, questions, and requests",
            "To monitor and analyze trends, usage, and activities",
        ],
    },
    {
        title: "Information Sharing",
        content: [
            "We do not sell your personal information to third parties.",
            "We may share data with trusted partners who assist in operating our services, under strict confidentiality agreements.",
        ],
    },
    {
        title: "Data Security",
        content: [
            "We implement industry-standard security measures to protect your information.",
            "While we strive to protect your data, no method of transmission is 100% secure.",
        ],
    },
    {
        title: "Cookies",
        content: [
            "We use cookies to track activity and store preferences.",
            "You can configure your browser to refuse cookies, though some features may not function properly.",
        ],
    },
    {
        title: "Your Rights",
        content: [
            "Access and receive a copy of your personal data",
            "Request correction of inaccurate data",
            "Request deletion of your data",
            "Object to or restrict processing",
            "Data portability",
        ],
    },
];

export default function PrivacyPolicyPage() {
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
                    <div className="w-12 h-1 bg-[#EB7416] mb-6" />
                    <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4 font-heading tracking-tight">
                        Privacy Policy
                    </h1>
                    <p className="text-[#999996]">
                        Last updated: January 2026
                    </p>
                </div>
            </section>

            {/* Content */}
            <section className="pb-24 px-6">
                <div className="max-w-3xl mx-auto">
                    <div className="prose prose-invert max-w-none">
                        <p className="text-read text-[#bcbdb9] text-lg leading-relaxed mb-12">
                            At Tech Field Solution, we respect your privacy and are committed to protecting your personal data.
                        </p>

                        <div className="space-y-10">
                            {sections.map((section, index) => (
                                <div key={section.title} className="p-6 bg-[#0a0a0a] border border-[#282926] rounded-xl">
                                    <div className="flex items-baseline gap-4 mb-4">
                                        <span className="text-[#EB7416] font-mono text-sm font-medium">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>
                                        <h2 className="text-lg font-semibold text-white">
                                            {section.title}
                                        </h2>
                                    </div>
                                    <div className="pl-10 space-y-3">
                                        {section.content.map((item, i) => (
                                            <p key={i} className="text-read text-[#bcbdb9] leading-relaxed text-sm">
                                                {item}
                                            </p>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Contact */}
                        <div className="mt-16 p-8 bg-[#0a0a0a] border border-[#282926] rounded-xl">
                            <h2 className="text-lg font-semibold text-white mb-4">Questions?</h2>
                            <p className="text-[#bcbdb9] mb-6">
                                If you have questions about this Privacy Policy, contact us:
                            </p>
                            <div className="space-y-2 text-[#999996]">
                                <p>
                                    <span className="text-[#e5b941]">Email:</span>{" "}
                                    <a href="mailto:privacy@techfieldsolution.com" className="hover:text-[#EB7416] transition-colors">
                                        privacy@techfieldsolution.com
                                    </a>
                                </p>
                                <p>
                                    <span className="text-[#e5b941]">Address:</span>{" "}
                                    Techno City, Garia, Kolkata 700152
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
