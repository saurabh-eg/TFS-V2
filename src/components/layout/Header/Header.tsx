"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, ArrowUpRight, Search, LayoutGrid } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

// ===========================================
// Types
// ===========================================

interface NavChild {
  label: string;
  href: string;
}

interface NavItemType {
  label: string;
  href: string;
  children?: NavChild[];
}

// ===========================================
// Header Component
// ===========================================

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  // Cast mainNav to proper type
  const navItems = siteConfig.mainNav as unknown as NavItemType[];

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-white/5 py-3"
          : "bg-transparent py-5"
      )}
    >
      {/* Using Tailwind instead of custom container-xl */}
      <div className="w-full max-w-[1320px] mx-auto px-6 md:px-12 xl:px-16">
        <nav className="flex items-center justify-between">
          {/* Logo - shifted right to align with navbar elements */}
          <Link
            href="/"
            className="relative z-50 flex items-center group ml-6 lg:ml-12"
          >
            <motion.img
              src="/images/logo/logo-orange-transparent.png"
              alt="Tech Field Solution"
              className="h-16 md:h-20 lg:h-[88px] w-auto"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <NavItem
                key={item.href}
                item={item}
                isActive={pathname === item.href}
                activeDropdown={activeDropdown}
                setActiveDropdown={setActiveDropdown}
              />
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Search Button */}
            <motion.button
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-white/20 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </motion.button>

            {/* Get Started Button - Arrow expands from left, arrow stays right */}
            <Link
              href="/contact"
              className="group inline-flex items-center relative"
            >
              {/* Orange Pill Background */}
              <span className="absolute inset-0 bg-accent rounded-full" />
              {/* Text - turns white on hover */}
              <motion.span
                className="relative z-30 pl-12 pr-6 py-2.5 text-background font-semibold text-sm transition-colors duration-300 group-hover:text-foreground"
                whileHover={{ x: -10 }}
              >
                Get Started
              </motion.span>
              {/* Dark Arrow - expands from LEFT to right, arrow stays on right */}
              <span className="absolute left-0 top-0 bottom-0 z-20 w-10 bg-background rounded-full flex items-center justify-end pr-2.5 border-2 border-accent transition-all duration-500 ease-out group-hover:w-[calc(100%-4px)] group-hover:right-[2px]">
                <ArrowUpRight className="w-4 h-4 text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>

            {/* Grid Menu Button */}
            <motion.button
              className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-foreground hover:bg-white/10 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Menu"
            >
              <LayoutGrid className="w-4 h-4" />
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden relative z-50 w-10 h-10 flex items-center justify-center"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          >
            <AnimatePresence mode="wait">
              {isMobileMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="w-6 h-6 text-foreground" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ opacity: 0, rotate: 90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: -90 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu className="w-6 h-6 text-foreground" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </nav>
      </div>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        pathname={pathname}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </header>
  );
}

// ===========================================
// Nav Item Component
// ===========================================

interface NavItemProps {
  item: NavItemType;
  isActive: boolean;
  activeDropdown: string | null;
  setActiveDropdown: (href: string | null) => void;
}

function NavItem({
  item,
  isActive,
  activeDropdown,
  setActiveDropdown,
}: NavItemProps) {
  const hasChildren = item.children && item.children.length > 0;
  const isDropdownOpen = activeDropdown === item.href;

  if (hasChildren) {
    return (
      <div
        className="relative"
        onMouseEnter={() => setActiveDropdown(item.href)}
        onMouseLeave={() => setActiveDropdown(null)}
      >
        <button
          className={cn(
            "flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors",
            isActive || isDropdownOpen
              ? "text-accent"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          {item.label}
          <ChevronDown
            className={cn(
              "w-4 h-4 transition-transform duration-200",
              isDropdownOpen && "rotate-180"
            )}
          />
        </button>

        <AnimatePresence>
          {isDropdownOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full left-0 pt-2"
            >
              <div className="bg-secondary/95 backdrop-blur-xl border border-white/10 rounded-xl p-2 min-w-50 shadow-2xl">
                {item.children?.map((child) => (
                  <Link
                    key={child.href}
                    href={child.href}
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-white/5 rounded-lg transition-colors"
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <Link
      href={item.href}
      className={cn(
        "px-4 py-2 text-sm font-medium transition-colors relative",
        isActive
          ? "text-accent"
          : "text-muted-foreground hover:text-foreground"
      )}
    >
      {item.label}
      {isActive && (
        <motion.div
          layoutId="activeNav"
          className="absolute bottom-0 left-4 right-4 h-0.5 bg-accent rounded-full"
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
        />
      )}
    </Link>
  );
}

// ===========================================
// Mobile Menu Component
// ===========================================

interface MobileMenuProps {
  isOpen: boolean;
  pathname: string;
  onClose: () => void;
}

function MobileMenu({ isOpen, pathname, onClose }: MobileMenuProps) {
  const navItems = siteConfig.mainNav as unknown as NavItemType[];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm lg:hidden z-40"
            onClick={onClose}
          />

          {/* Menu Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-75 bg-secondary border-l border-white/10 lg:hidden z-40 overflow-y-auto"
          >
            <div className="pt-24 pb-8 px-6">
              {/* Nav Links */}
              <nav className="space-y-1">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <MobileNavItem
                      item={item}
                      isActive={pathname === item.href}
                    />
                  </motion.div>
                ))}
              </nav>

              {/* CTA Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-8"
              >
                <Link
                  href="/contact"
                  className="btn-primary w-full justify-center"
                  onClick={onClose}
                >
                  <span>Get Started</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </motion.div>

              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-8 pt-8 border-t border-white/10"
              >
                <p className="text-sm text-muted-foreground mb-2">
                  Get in touch
                </p>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-foreground hover:text-accent transition-colors"
                >
                  {siteConfig.contact.email}
                </a>
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ===========================================
// Mobile Nav Item Component
// ===========================================

interface MobileNavItemProps {
  item: NavItemType;
  isActive: boolean;
}

function MobileNavItem({ item, isActive }: MobileNavItemProps) {
  const [isOpen, setIsOpen] = useState(false);
  const hasChildren = item.children && item.children.length > 0;

  if (hasChildren) {
    return (
      <div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            "w-full flex items-center justify-between px-4 py-3 rounded-lg text-base font-medium transition-colors",
            isActive
              ? "text-accent bg-accent/10"
              : "text-muted-foreground hover:text-foreground hover:bg-white/5"
          )}
        >
          {item.label}
          <ChevronDown
            className={cn(
              "w-4 h-4 transition-transform duration-200",
              isOpen && "rotate-180"
            )}
          />
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="pl-4 py-1">
                {item.children?.map((child) => (
                  <Link
                    key={child.href}
                    href={child.href}
                    className="block px-4 py-2.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <Link
      href={item.href}
      className={cn(
        "block px-4 py-3 rounded-lg text-base font-medium transition-colors",
        isActive
          ? "text-accent bg-accent/10"
          : "text-muted-foreground hover:text-foreground hover:bg-white/5"
      )}
    >
      {item.label}
    </Link>
  );
}

export default Header;
