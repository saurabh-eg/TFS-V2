"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Lock, ArrowRight, Eye, EyeOff, ArrowLeft, User } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function SignupPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setTimeout(() => setIsLoading(false), 2000);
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
                                src="/images/logo/logo-orange-transparent.webp"
                                alt="Tech Field Solution"
                                width={220}
                                height={70}
                                className="h-16 w-auto"
                            />
                        </Link>
                        <Link
                            href="/"
                            className="flex items-center gap-2 text-[#999996] hover:text-[#EB7416] transition-colors text-sm"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Back to Home
                        </Link>
                    </div>

                    <div>
                        <div className="w-16 h-1 bg-[#e5b941] mb-8" />
                        <h2 className="text-3xl text-white font-bold mb-4">
                            Start your digital journey
                        </h2>
                        <p className="text-[#bcbdb9] text-lg leading-relaxed">
                            Join thousands of businesses who trust Tech Field Solution for their digital transformation needs.
                        </p>
                        <div className="mt-8 grid grid-cols-3 gap-4">
                            <div className="text-center">
                                <div className="text-2xl font-bold text-[#EB7416]">500+</div>
                                <div className="text-xs text-[#999996]">Projects</div>
                            </div>
                            <div className="text-center">
                                <div className="text-2xl font-bold text-[#e5b941]">98%</div>
                                <div className="text-xs text-[#999996]">Satisfaction</div>
                            </div>
                            <div className="text-center">
                                <div className="text-2xl font-bold text-[#EB7416]">24/7</div>
                                <div className="text-xs text-[#999996]">Support</div>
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
                            href="/"
                            className="inline-flex items-center gap-2 text-[#999996] hover:text-[#EB7416] transition-colors text-sm mb-6"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Back to Home
                        </Link>
                        <Link href="/" className="flex items-center gap-2">
                            <Image
                                src="/images/logo/logo-orange-transparent.webp"
                                alt="Tech Field Solution"
                                width={160}
                                height={50}
                                className="h-10 w-auto"
                            />
                        </Link>
                    </div>

                    <div className="mb-10">
                        <h1 className="text-3xl font-bold text-white mb-2">Create account</h1>
                        <p className="text-[#999996]">Get started with your free account</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="name" className="block text-sm text-[#bcbdb9] mb-2">
                                Full Name
                            </label>
                            <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#999996]" />
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    required
                                    className="w-full pl-12 pr-4 py-3.5 bg-[#0a0a0a] border border-[#282926] rounded-xl text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416] transition-colors"
                                    placeholder="John Doe"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm text-[#bcbdb9] mb-2">
                                Email
                            </label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#999996]" />
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    required
                                    className="w-full pl-12 pr-4 py-3.5 bg-[#0a0a0a] border border-[#282926] rounded-xl text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416] transition-colors"
                                    placeholder="you@company.com"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm text-[#bcbdb9] mb-2">
                                Password
                            </label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#999996]" />
                                <input
                                    type={showPassword ? "text" : "password"}
                                    id="password"
                                    name="password"
                                    required
                                    className="w-full pl-12 pr-12 py-3.5 bg-[#0a0a0a] border border-[#282926] rounded-xl text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416] transition-colors"
                                    placeholder="Min. 8 characters"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#999996] hover:text-[#EB7416] transition-colors"
                                >
                                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                        </div>

                        <div className="pt-2">
                            <label className="flex items-start gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    required
                                    className="w-4 h-4 mt-0.5 rounded border-[#282926] bg-[#0a0a0a] accent-[#EB7416]"
                                />
                                <span className="text-sm text-[#999996]">
                                    I agree to the{" "}
                                    <Link href="/terms-and-conditions" className="text-[#EB7416] hover:underline">
                                        Terms of Service
                                    </Link>{" "}
                                    and{" "}
                                    <Link href="/privacy-policy" className="text-[#EB7416] hover:underline">
                                        Privacy Policy
                                    </Link>
                                </span>
                            </label>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#EB7416] text-black font-semibold rounded-xl hover:bg-[#FF8C2E] transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-6"
                        >
                            {isLoading ? (
                                <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                            ) : (
                                <>
                                    Create Account
                                    <ArrowRight className="w-4 h-4" />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-8">
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-[#282926]" />
                            </div>
                            <div className="relative flex justify-center">
                                <span className="px-4 bg-[#050505] text-[#999996] text-sm">or sign up with</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3 mt-6">
                            <button className="flex items-center justify-center gap-2 py-3 bg-[#0a0a0a] border border-[#282926] rounded-xl text-[#bcbdb9] hover:border-[#EB7416]/50 hover:text-white transition-all text-sm">
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                                </svg>
                                Google
                            </button>
                            <button className="flex items-center justify-center gap-2 py-3 bg-[#0a0a0a] border border-[#282926] rounded-xl text-[#bcbdb9] hover:border-[#EB7416]/50 hover:text-white transition-all text-sm">
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                </svg>
                                GitHub
                            </button>
                        </div>
                    </div>

                    <p className="text-center mt-10 text-[#999996] text-sm">
                        Already have an account?{" "}
                        <Link href="/login" className="text-[#EB7416] hover:text-[#FF8C2E] transition-colors font-medium">
                            Sign in
                        </Link>
                    </p>
                </motion.div>
            </div>
        </div>
    );
}
