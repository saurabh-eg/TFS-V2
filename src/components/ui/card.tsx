import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// ===========================================
// Card Variants
// ===========================================

const cardVariants = cva(
  // Base styles
  "rounded-2xl transition-all duration-300",
  {
    variants: {
      variant: {
        // Default - Subtle background
        default: "bg-secondary border border-white/5",
        // Bordered - More prominent border
        bordered: "bg-secondary/50 border-2 border-white/10",
        // Elevated - With shadow
        elevated:
          "bg-secondary border border-white/5 shadow-xl shadow-black/20",
        // Glass - Glassmorphism effect
        glass:
          "bg-white/5 backdrop-blur-xl border border-white/10",
        // Gradient - Gradient border
        gradient:
          "bg-secondary relative before:absolute before:inset-0 before:rounded-2xl before:p-px before:bg-linear-to-br before:from-accent/50 before:via-transparent before:to-accent/20 before:-z-10",
        // Interactive - Hover effects (no border change, smooth scale)
        interactive:
          "bg-secondary border border-white/5 hover:bg-secondary/80 hover:scale-[1.02] cursor-pointer group",
      },
      padding: {
        none: "p-0",
        sm: "p-4",
        md: "p-6",
        lg: "p-8",
        xl: "p-10",
      },
    },
    defaultVariants: {
      variant: "default",
      padding: "md",
    },
  }
);

// ===========================================
// Card Props
// ===========================================

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
  VariantProps<typeof cardVariants> { }

// ===========================================
// Card Component
// ===========================================

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant, padding, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(cardVariants({ variant, padding, className }))}
      {...props}
    />
  )
);
Card.displayName = "Card";

// ===========================================
// Card Header
// ===========================================

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5", className)}
    {...props}
  />
));
CardHeader.displayName = "CardHeader";

// ===========================================
// Card Title
// ===========================================

const CardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      "text-xl font-heading font-semibold text-foreground leading-tight",
      className
    )}
    {...props}
  />
));
CardTitle.displayName = "CardTitle";

// ===========================================
// Card Description
// ===========================================

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
));
CardDescription.displayName = "CardDescription";

// ===========================================
// Card Content
// ===========================================

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("", className)} {...props} />
));
CardContent.displayName = "CardContent";

// ===========================================
// Card Footer
// ===========================================

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center pt-4", className)}
    {...props}
  />
));
CardFooter.displayName = "CardFooter";

// ===========================================
// Card Image
// ===========================================

const CardImage = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    aspectRatio?: "video" | "square" | "portrait" | "auto";
  }
>(({ className, aspectRatio = "video", ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "relative overflow-hidden rounded-xl",
      {
        "aspect-video": aspectRatio === "video",
        "aspect-square": aspectRatio === "square",
        "aspect-3/4": aspectRatio === "portrait",
      },
      className
    )}
    {...props}
  />
));
CardImage.displayName = "CardImage";

export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  CardImage,
  cardVariants,
};
