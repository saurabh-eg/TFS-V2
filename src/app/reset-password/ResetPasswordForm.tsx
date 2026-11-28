"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle, Lock, Eye, EyeOff } from "@/components/icons";
import Link from "next/link";
import Image from "next/image";

type ResetPasswordFormProps = {
    token: string;
};

export default function ResetPasswordForm({ token }: ResetPasswordFormProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [isCompleted, setIsCompleted] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!token) {
            setMessage("Missing reset token.");
            return;
        }

        if (password !== confirmPassword) {
            setMessage("Passwords do not match.");
            return;
        }

        setIsLoading(true);
        setMessage("");

        try {
            const response = await fetch("/api/auth/reset-password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ token, password }),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result?.message || "Failed to reset password");
            }

            setIsCompleted(true);
        } catch (error) {
            setMessage(error instanceof Error ? error.message : "Failed to reset password");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#050505] flex">
            <div className="hidden lg:flex lg:w-1/2 relative bg-[#0a0a0a]">
                <div className="relative z-10 flex flex-col justify-between p-12 w-full">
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
                        <Link href="/login" className="flex items-center gap-2 text-[#999996] hover:text-[#EB7416] transition-colors text-sm">
                            <ArrowLeft className="w-4 h-4" />
                            Back to Login
                        </Link>
                    </div>

                    <div className="max-w-md">
                        <div className="w-16 h-1 bg-[#e5b941] mb-8" />
                        <h2 className="text-3xl text-white font-bold mb-4">Create a new password</h2>
                        <p className="text-[#bcbdb9] text-lg leading-relaxed mb-8">
                            Use a strong password you have not used before. After updating it, we will sign you back into your account.
                        </p>
                        <div className="space-y-4">
                            <div className="flex items-center gap-3 text-[#bcbdb9]">
                                <div className="w-8 h-8 rounded-full bg-[#e5b941] flex items-center justify-center">
                                    <span className="text-black text-sm font-semibold">1</span>
                                </div>
                                Enter a new password
                            </div>
                            <div className="flex items-center gap-3 text-[#bcbdb9]">
                                <div className="w-8 h-8 rounded-full bg-[#e5b941] flex items-center justify-center">
                                    <span className="text-black text-sm font-semibold">2</span>
                                </div>
                                Confirm the password
                            </div>
                            <div className="flex items-center gap-3 text-[#bcbdb9]">
                                <div className="w-8 h-8 rounded-full bg-[#e5b941] flex items-center justify-center">
                                    <span className="text-black text-sm font-semibold">3</span>
                                </div>
                                Return to login
                            </div>
                        </div>
                    </div>

                    <div className="text-[#999996] text-sm">© 2026 Tech Field Solution. All rights reserved.</div>
                </div>
            </div>

            <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
                <div className="w-full max-w-sm">
                    <div className="lg:hidden mb-10">
                        <Link href="/login" className="inline-flex items-center gap-2 text-[#999996] hover:text-[#EB7416] transition-colors text-sm mb-6">
                            <ArrowLeft className="w-4 h-4" />
                            Back to Login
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

                    {!isCompleted ? (
                        <>
                            <div className="mb-10">
                                <h1 className="text-3xl font-bold text-white mb-2">Reset password</h1>
                                <p className="text-[#999996]">Enter your new password below</p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                {message ? (
                                    <div className="rounded-xl border border-[#282926] bg-[#0a0a0a] px-4 py-3 text-sm text-[#bcbdb9]">
                                        {message}
                                    </div>
                                ) : null}

                                {!token ? (
                                    <div className="rounded-xl border border-[#5a2d1d] bg-[#1a0f0a] px-4 py-3 text-sm text-[#ffb08a]">
                                        The reset link is missing a token. Please request a new one.
                                    </div>
                                ) : null}

                                <div>
                                    <label htmlFor="password" className="block text-sm text-[#bcbdb9] mb-2">New Password</label>
                                    <div className="relative">
                                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#999996]" />
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            id="password"
                                            name="password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                            className="w-full pl-12 pr-12 py-3.5 bg-[#0a0a0a] border border-[#282926] rounded-xl text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416] transition-colors"
                                            placeholder="••••••••"
                                        />
                                        <button type="button" onClick={() => setShowPassword((value) => !value)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#999996] hover:text-[#EB7416] transition-colors">
                                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                        </button>
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="confirmPassword" className="block text-sm text-[#bcbdb9] mb-2">Confirm Password</label>
                                    <div className="relative">
                                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#999996]" />
                                        <input
                                            type={showConfirmPassword ? "text" : "password"}
                                            id="confirmPassword"
                                            name="confirmPassword"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            required
                                            className="w-full pl-12 pr-12 py-3.5 bg-[#0a0a0a] border border-[#282926] rounded-xl text-white placeholder-[#999996] focus:outline-none focus:border-[#EB7416] transition-colors"
                                            placeholder="••••••••"
                                        />
                                        <button type="button" onClick={() => setShowConfirmPassword((value) => !value)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#999996] hover:text-[#EB7416] transition-colors">
                                            {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                        </button>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isLoading || !token}
                                    className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#EB7416] text-black font-semibold rounded-xl hover:bg-[#FF8C2E] transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-8"
                                >
                                    {isLoading ? (
                                        <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                                    ) : (
                                        <>
                                            Update Password
                                            <ArrowRight className="w-4 h-4" />
                                        </>
                                    )}
                                </button>
                            </form>
                        </>
                    ) : (
                        <div className="text-center">
                            <div className="w-16 h-16 bg-[#EB7416]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                                <CheckCircle className="w-8 h-8 text-[#EB7416]" />
                            </div>
                            <h2 className="text-2xl font-bold text-white mb-3">Password updated</h2>
                            <p className="text-[#999996] mb-8">Your password has been reset successfully.</p>
                            <Link href="/login" className="inline-flex items-center gap-2 px-6 py-3 bg-[#0a0a0a] border border-[#282926] rounded-xl text-white hover:border-[#EB7416]/50 transition-colors">
                                <ArrowLeft className="w-4 h-4" />
                                Back to Login
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}