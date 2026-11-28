import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface AnimatedButtonProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "primary" | "outline";
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  target?: string;
  rel?: string;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

const sizeClasses = {
  sm: {
    text: "pl-12 pr-5 py-2.5 text-xs md:text-sm",
    arrow: "w-10 pr-2.5",
    icon: "w-4 h-4",
  },
  md: {
    text: "pl-14 md:pl-16 pr-6 md:pr-8 py-3 md:py-4 text-sm md:text-base",
    arrow: "w-12 md:w-14 pr-3",
    icon: "w-5 h-5",
  },
  lg: {
    text: "pl-16 md:pl-18 pr-7 md:pr-9 py-4 md:py-5 text-base md:text-lg",
    arrow: "w-14 md:w-16 pr-3.5",
    icon: "w-6 h-6",
  },
};

/**
 * AnimatedButton - A reusable button with expanding arrow animation
 * 
 * Features:
 * - Orange pill background with black text
 * - Dark arrow circle that expands on hover
 * - Text transitions to white and shifts left on hover
 * - Arrow icon animates on hover
 * 
 * @example
 * <AnimatedButton href="/services">Explore More</AnimatedButton>
 * <AnimatedButton href="/contact" size="sm">Get Started</AnimatedButton>
 */
export function AnimatedButton({
  href,
  children,
  className,
  size = "md",
  variant = "primary",
  icon,
  iconPosition = "right",
  target,
  rel,
  onMouseEnter,
  onMouseLeave,
}: AnimatedButtonProps) {
  const sizes = sizeClasses[size];

  // Outline variant - premium gold hover effect
  if (variant === "outline") {
    return (
      <Link
        href={href}
        target={target}
        rel={rel}
        className={cn(
          "group relative inline-flex items-center gap-2 px-6 py-3 border-2 border-gold/60 text-gold rounded-full font-semibold overflow-hidden transition-all duration-300",
          "hover:border-gold hover:text-black hover:scale-[1.02]",
          size === "sm" && "px-4 py-2 text-sm",
          size === "lg" && "px-8 py-4 text-lg",
          className
        )}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      >
        {/* Gold background sweep on hover */}
        <span className="absolute inset-0 bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-left rounded-full" />

        {/* Content */}
        <span className="relative z-10 flex items-center gap-2">
          {iconPosition === "left" && icon}
          {children}
          {iconPosition === "right" && (icon || <ArrowUpRight className={cn(sizes.icon, "transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5")} />)}
        </span>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      target={target}
      rel={rel}
      className={cn("group inline-flex items-center relative", className)}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {/* Orange Pill Background */}
      <span className="absolute inset-0 bg-accent rounded-full" />

      {/* Text - turns white on hover */}
      <span
        className={cn(
          "relative z-30 text-background font-semibold transition-all duration-300 group-hover:text-foreground group-hover:scale-[1.02] group-hover:-translate-x-3",
          sizes.text
        )}
      >
        {children}
      </span>

      {/* Dark Arrow - expands from LEFT to right, arrow stays on right */}
      <span
        className={cn(
          "absolute left-0 top-0 bottom-0 z-20 bg-background rounded-full flex items-center justify-end border-2 border-accent transition-all duration-500 ease-out group-hover:w-[calc(100%-4px)] group-hover:right-0.5",
          sizes.arrow
        )}
      >
        <ArrowUpRight
          className={cn(
            "text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
            sizes.icon
          )}
        />
      </span>
    </Link>
  );
}
