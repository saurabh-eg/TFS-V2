"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowRight, ArrowLeft, CheckCircle } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function ForgotPasswordPage() {
    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setMessage("");

        try {
            const response = await fetch("/api/auth/forgot-password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result?.message || "Failed to send reset link");
            }

            if (result?.data?.resetLink && process.env.NODE_ENV === "development") {
                setMessage(`Dev reset link: ${result.data.resetLink}`);
            }

            setIsSubmitted(true);
        } catch (error) {
            setMessage(error instanceof Error ? error.message : "Failed to send reset link");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#050505] flex">
            {/* Left Panel - Branding */}
            <div className="hidden lg:flex lg:w-1/2 relative bg-[#0a0a0a]">
                <div className="relative z-10 flex flex-col justify-between p-12 w-full">
                    {/* Logo & Back Button */}
                    <div className="flex items-center justify-between">
                        <Link href="/" className="flex items-center gap-3">
                            <Image
                                src="/images/logo/logo-orange-transparent.png"
                                alt="Tech Field Solution"
                                width={220}
                                height={70}
                                className="h-16 w-auto"
                            />
                        </Link>
                        <Link
                            href="/login"
                            className="flex items-center gap-2 text-[#999996] hover:text-[#EB7416] transition-colors text-sm"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Back to Login
                        </Link>
                    </div>

                    <div className="max-w-md">
                        <div className="w-16 h-1 bg-[#e5b941] mb-8" />
                        <h2 className="text-3xl text-white font-bold mb-4">
                            Don&apos;t worry, it happens!
                        </h2>
                        <p className="text-[#bcbdb9] text-lg leading-relaxed mb-8">
                            We&apos;ll send you a secure link to reset your password. Just enter your email address and check your inbox.
                        </p>
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-[#e5b941] flex items-center justify-center">
                                    <span className="text-black text-sm font-semibold">1</span>
                                </div>
                                <span className="text-[#bcbdb9]">Enter your email address</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-[#e5b941] flex items-center justify-center">
                                    <span className="text-black text-sm font-semibold">2</span>
                                </div>
                                <span className="text-[#bcbdb9]">Check your inbox for the reset link</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-[#e5b941] flex items-center justify-center">
                                    <span className="text-black text-sm font-semibold">3</span>
                                </div>
                                <span className="text-[#bcbdb9]">Create a new secure password</span>
                            </div>
                        </div>
                    </div>

                    <div className="text-[#999996] text-sm">
                        © 2026 Tech Field Solution. All rights reserved.
                    </div>
                </div>
            </div>

            {/* Right Panel - Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full max-w-sm"
                >
                    {/* Mobile Header */}
                    <div className="lg:hidden mb-10">
                        <Link
                            href="/login"
                            className="inline-flex items-center gap-2 text-[#999996] hover:text-[#EB7416] transition-colors text-sm mb-6"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Back to Login
                        </Link>
                        <Link href="/" className="flex items-center gap-2">
                            <Image
                                src="/images/logo/logo-orange-transparent.png"
                                alt="Tech Field Solution"
                                width={160}
                                height={50}
                                className="h-10 w-auto"
                            />
                        </Link>
                    </div>

                    {!isSubmitted ? (
                        <>
                            <div className="mb-10">
                                <h1 className="text-3xl font-bold text-white mb-2">Reset password</h1>
                                <p className="text-[#999996]">Enter your email to receive a reset link</p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                {message ? (
                                    <div className="rounded-xl border border-[#282926] bg-[#0a0a0a] px-4 py-3 text-sm text-[#bcbdb9]">
                                        {message}
                                    </div>
                                ) : null}
                                <div>
                                    <label htmlFor="email" className="block text-sm text-[#bcbdb9] mb-2">
                                        Email Address
                                    </label>
                                    <div className="relative">
                                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#999996]" />
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                            className="w-full pl-12 pr-4 py-3.5 bg-[#0a0a0a] border border-[#282926] rounded-xl text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416] transition-colors"
                                            placeholder="you@company.com"
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#EB7416] text-black font-semibold rounded-xl hover:bg-[#FF8C2E] transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-8"
                                >
                                    {isLoading ? (
                                        <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                                    ) : (
                                        <>
                                            Send Reset Link
                                            <ArrowRight className="w-4 h-4" />
                                        </>
                                    )}
                                </button>
                            </form>
                        </>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-center"
                        >
                            <div className="w-16 h-16 bg-[#EB7416]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                                <CheckCircle className="w-8 h-8 text-[#EB7416]" />
                            </div>
                            <h2 className="text-2xl font-bold text-white mb-3">Check your inbox</h2>
                            <p className="text-[#999996] mb-6">
                                We&apos;ve sent a password reset link to <br />
                                <span className="text-white font-medium">{email}</span>
                            </p>
                            <p className="text-[#999996] text-sm mb-8">
                                Didn&apos;t receive the email? Check your spam folder or{" "}
                                <button
                                    onClick={() => setIsSubmitted(false)}
                                    className="text-[#EB7416] hover:underline"
                                >
                                    try again
                                </button>
                            </p>
                            <Link
                                href="/login"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-[#0a0a0a] border border-[#282926] rounded-xl text-white hover:border-[#EB7416]/50 transition-colors"
                            >
                                <ArrowLeft className="w-4 h-4" />
                                Back to Login
                            </Link>
                        </motion.div>
                    )}

                    <p className="text-center mt-10 text-[#999996] text-sm">
                        Remember your password?{" "}
                        <Link href="/login" className="text-[#EB7416] hover:text-[#FF8C2E] transition-colors font-medium">
                            Sign in
                        </Link>
                    </p>
                </motion.div>
            </div>
        </div>
    );
}
