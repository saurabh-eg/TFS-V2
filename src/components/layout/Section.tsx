"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// ===========================================
// Section Variants
// ===========================================

const sectionVariants = cva(
  // Base styles
  "relative w-full",
  {
    variants: {
      background: {
        default: "bg-background",
        secondary: "bg-secondary",
        gradient:
          "bg-linear-to-b from-background via-secondary/50 to-background",
        pattern: "bg-background",
        accent: "bg-accent/5",
      },
      spacing: {
        none: "py-0",
        sm: "py-12 md:py-16",
        md: "py-16 md:py-24",
        lg: "py-20 md:py-32",
        xl: "py-24 md:py-40",
      },
      container: {
        none: "",
        sm: "w-full max-w-[720px] mx-auto px-6 md:px-12 xl:px-16",
        md: "w-full max-w-[960px] mx-auto px-6 md:px-12 xl:px-16",
        lg: "w-full max-w-[1140px] mx-auto px-6 md:px-12 xl:px-16",
        xl: "w-full max-w-[1320px] mx-auto px-6 md:px-12 xl:px-16",
        full: "w-full px-6 md:px-12 xl:px-16",
      },
    },
    defaultVariants: {
      background: "default",
      spacing: "md",
      container: "xl",
    },
  }
);

// ===========================================
// Section Props
// ===========================================

export interface SectionProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof sectionVariants> {
  as?: "section" | "div" | "article" | "aside";
  withPattern?: boolean;
  withGradient?: boolean;
}

// ===========================================
// Section Component
// ===========================================

const Section = React.forwardRef<HTMLDivElement, SectionProps>(
  (
    {
      className,
      background,
      spacing,
      container,
      as: Component = "section",
      withPattern = false,
      withGradient = false,
      children,
      ...props
    },
    ref
  ) => {
    const containerClass = container !== "none" ? container : "";

    return (
      <div
        ref={ref}
        className={cn(
          sectionVariants({ background, spacing, className }),
          "overflow-hidden"
        )}
        {...(props as React.HTMLAttributes<HTMLDivElement>)}
      >
        {/* Background Pattern */}
        {withPattern && (
          <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.5) 1px, transparent 0)`,
              backgroundSize: "32px 32px",
            }}
          />
        )}

        {/* Gradient Overlay */}
        {withGradient && (
          <div className="absolute inset-0 bg-linear-to-b from-accent/5 via-transparent to-transparent pointer-events-none" />
        )}

        {/* Content */}
        {containerClass ? (
          <div className={cn(containerClass, "relative z-10")}>{children}</div>
        ) : (
          <div className="relative z-10">{children}</div>
        )}
      </div>
    );
  }
);
Section.displayName = "Section";

// ===========================================
// Section Header Component
// ===========================================

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center" | "right";
  className?: string;
  children?: React.ReactNode;
}

const SectionHeader = React.forwardRef<HTMLDivElement, SectionHeaderProps>(
  (
    { eyebrow, title, description, align = "center", className, children },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          "mb-12 md:mb-16",
          {
            "text-left": align === "left",
            "text-center mx-auto": align === "center",
            "text-right ml-auto": align === "right",
          },
          align === "center" && "max-w-3xl",
          className
        )}
      >
        {eyebrow && (
          <span className="inline-block text-accent text-sm font-medium tracking-wider uppercase mb-4">
            {eyebrow}
          </span>
        )}
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-4">
          {title}
        </h2>
        {description && (
          <p className="text-muted-foreground text-lg leading-relaxed">
            {description}
          </p>
        )}
        {children}
      </div>
    );
  }
);
SectionHeader.displayName = "SectionHeader";

// ===========================================
// Section Divider Component
// ===========================================

interface SectionDividerProps {
  variant?: "line" | "gradient" | "dots" | "wave";
  className?: string;
}

function SectionDivider({
  variant = "gradient",
  className,
}: SectionDividerProps) {
  if (variant === "line") {
    return (
      <div className={cn("w-full h-px bg-white/10", className)} />
    );
  }

  if (variant === "gradient") {
    return (
      <div
        className={cn(
          "w-full h-px bg-linear-to-r from-transparent via-white/20 to-transparent",
          className
        )}
      />
    );
  }

  if (variant === "dots") {
    return (
      <div className={cn("flex items-center justify-center gap-2", className)}>
        <div className="w-1.5 h-1.5 rounded-full bg-accent" />
        <div className="w-1.5 h-1.5 rounded-full bg-accent/60" />
        <div className="w-1.5 h-1.5 rounded-full bg-accent/30" />
      </div>
    );
  }

  // Wave variant
  return (
    <svg
      className={cn("w-full h-12 text-secondary", className)}
      viewBox="0 0 1200 120"
      preserveAspectRatio="none"
    >
      <path
        d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
        fill="currentColor"
      />
    </svg>
  );
}

export { Section, SectionHeader, SectionDivider, sectionVariants };
