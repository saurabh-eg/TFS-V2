"use client";

import { usePathname } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

// Routes that should NOT show header/footer
const authRoutes = ["/login", "/signup", "/forgot-password", "/reset-password"];

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    // Check if current route is an auth route
    const isAuthRoute = authRoutes.some((route) => pathname.startsWith(route));
    const isAdminRoute = pathname.startsWith("/admin");

    if (isAuthRoute || isAdminRoute) {
        // Auth pages - no header/footer
        return <>{children}</>;
    }

    // Regular pages - with header/footer
    return (
        <>
            <Header />
            <main className="min-h-screen">{children}</main>
            <Footer />
        </>
    );
}
