"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

/**
 * Navigation-only loading screen.
 *
 * It never shows on the first page load (that would hide content and hurt
 * Core Web Vitals). It shows only while the user is moving to another page
 * and the next page has not arrived after SHOW_DELAY_MS, so fast or
 * prefetched navigations never flash it.
 *
 * Start signals: a click on an internal <a> (Next <Link> renders one), the
 * browser back/forward buttons, or `startNavigationLoader()` for code that
 * navigates with router.push(). End signal: the pathname changes, which in
 * the App Router happens once the new page is ready to render.
 */

const SHOW_DELAY_MS = 300; // wait this long before showing anything
const MAX_VISIBLE_MS = 15000; // safety net: never cover the page longer than this
const START_EVENT = "tfs:navigation-start";

/** Call before a programmatic navigation (router.push) to show the loader if it is slow. */
export function startNavigationLoader() {
    if (typeof window !== "undefined") window.dispatchEvent(new Event(START_EVENT));
}

function isInternalNavigation(anchor: HTMLAnchorElement, event: MouseEvent) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false;
    if (anchor.target && anchor.target !== "_self") return false;
    if (anchor.hasAttribute("download")) return false;

    const href = anchor.getAttribute("href");
    if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return false;

    const url = new URL(anchor.href, window.location.href);
    if (url.origin !== window.location.origin) return false;

    // Same page (or only the hash/query changes): no page load to wait for.
    return url.pathname !== window.location.pathname;
}

export function NavigationLoader() {
    const pathname = usePathname();
    const [visible, setVisible] = useState(false);
    const [progress, setProgress] = useState(0);
    const showTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const maxTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const tick = useRef<ReturnType<typeof setInterval> | null>(null);

    const clearTimers = useCallback(() => {
        if (showTimer.current) clearTimeout(showTimer.current);
        if (maxTimer.current) clearTimeout(maxTimer.current);
        if (tick.current) clearInterval(tick.current);
        showTimer.current = maxTimer.current = tick.current = null;
    }, []);

    const start = useCallback(() => {
        clearTimers();
        showTimer.current = setTimeout(() => {
            setProgress(10);
            setVisible(true);
            // Ease toward 90% while waiting; the last 10% happens when the page arrives.
            tick.current = setInterval(() => {
                setProgress((p) => (p < 90 ? p + (90 - p) * 0.1 : p));
            }, 150);
        }, SHOW_DELAY_MS);
        maxTimer.current = setTimeout(() => {
            clearTimers();
            setVisible(false);
        }, MAX_VISIBLE_MS);
    }, [clearTimers]);

    const currentPath = useRef(pathname);

    // Listen for navigation starts.
    useEffect(() => {
        const onClick = (event: MouseEvent) => {
            const anchor = (event.target as Element | null)?.closest?.("a");
            if (anchor && isInternalNavigation(anchor as HTMLAnchorElement, event)) start();
        };
        // Back/forward: only when it lands on a different page (not a hash change).
        const onPopState = () => {
            if (window.location.pathname !== currentPath.current) start();
        };
        // Capture phase: Next <Link> calls preventDefault in its own handler.
        document.addEventListener("click", onClick, true);
        window.addEventListener("popstate", onPopState);
        window.addEventListener(START_EVENT, start);
        return () => {
            document.removeEventListener("click", onClick, true);
            window.removeEventListener("popstate", onPopState);
            window.removeEventListener(START_EVENT, start);
        };
    }, [start]);

    // The new page has arrived: hide the loader (it fades out via AnimatePresence).
    // Done during render, React's pattern for resetting state when a value changes.
    const [prevPath, setPrevPath] = useState(pathname);
    if (pathname !== prevPath) {
        setPrevPath(pathname);
        setVisible(false);
        setProgress(0);
    }

    // ...and cancel any pending show/progress timers.
    useEffect(() => {
        currentPath.current = pathname;
        clearTimers();
    }, [pathname, clearTimers]);

    useEffect(() => clearTimers, [clearTimers]);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-sm flex flex-col items-center justify-center"
                    role="status"
                    aria-live="polite"
                    aria-label="Loading page"
                >
                    {/* Logo */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="mb-8"
                    >
                        <Image
                            src="/images/logo/logo-orange-transparent.webp"
                            alt="Tech Field Solution"
                            width={180}
                            height={105}
                            className="h-16 w-auto"
                        />
                    </motion.div>

                    {/* Progress bar */}
                    <div className="w-48 md:w-64">
                        <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                            <motion.div
                                className="h-full bg-gold rounded-full"
                                animate={{ width: `${Math.min(progress, 100)}%` }}
                                transition={{ duration: 0.15 }}
                            />
                        </div>
                        <p className="text-center text-muted-foreground text-sm mt-4">Loading...</p>
                    </div>

                    {/* Animated dots */}
                    <div className="flex gap-1.5 mt-6" aria-hidden="true">
                        {[0, 1, 2].map((i) => (
                            <motion.div
                                key={i}
                                className="w-2 h-2 rounded-full bg-gold"
                                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                                transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.2, ease: "easeInOut" }}
                            />
                        ))}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

export default NavigationLoader;
