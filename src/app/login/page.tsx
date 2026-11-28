"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Mail, Lock, ArrowRight, Eye, EyeOff, ArrowLeft } from "@/components/icons";
import Link from "next/link";
import Image from "next/image";

export default function LoginPage() {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        setIsLoading(true);

        try {
            const formData = new FormData(e.currentTarget);
            const email = formData.get("email") as string;
            const password = formData.get("password") as string;

            const response = await fetch("/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Login failed. Please try again.");
                return;
            }

            // The server set the session as httpOnly cookies; nothing to store here.
            // Redirect to the requested admin page (same-site paths only, never "//host").
            const next =
                typeof window !== "undefined"
                    ? new URLSearchParams(window.location.search).get("next")
                    : null;
            const safeNext = next && next.startsWith("/admin") && !next.startsWith("//") ? next : null;
            router.push(safeNext || "/admin");
        } catch (err) {
            setError("An error occurred. Please try again.");
            console.error("Login error:", err);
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
                        <blockquote className="text-2xl text-white font-light leading-relaxed mb-6">
                            &ldquo;Tech Field Solution transformed our digital presence completely. Their team delivered beyond expectations.&rdquo;
                        </blockquote>
                        <div className="flex items-center gap-4">
                            <Image
                                src="/images/team/team-2.webp"
                                alt="Sarah Johnson"
                                width={48}
                                height={48}
                                className="w-12 h-12 rounded-full object-cover"
                            />
                            <div>
                                <div className="text-white font-medium">Sarah Johnson</div>
                                <div className="text-[#999996] text-sm">CEO, Startup Inc.</div>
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
                        <h1 className="text-3xl font-bold text-white mb-2">Welcome back</h1>
                        <p className="text-[#999996]">Enter your credentials to continue</p>
                    </div>

                    {error && (
                        <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
                            <p className="text-red-400 text-sm">{error}</p>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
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
                                    placeholder="••••••••"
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

                        <div className="flex items-center justify-end pt-2">
                            <Link href="/forgot-password" className="text-sm text-[#EB7416] hover:text-[#FF8C2E] transition-colors">
                                Forgot password?
                            </Link>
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
                                    Sign in
                                    <ArrowRight className="w-4 h-4" />
                                </>
                            )}
                        </button>
                    </form>

                    <p className="text-center mt-10 text-[#999996] text-sm">
                        Admin access is by invitation only.
                    </p>
                </motion.div>
            </div>
        </div>
    );
}
