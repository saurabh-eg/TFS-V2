"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { forwardRef, type ReactNode } from "react";
import {
  fadeUpVariants,
  fadeDownVariants,
  fadeLeftVariants,
  fadeRightVariants,
  fadeVariants,
  defaultViewport,
} from "@/lib/constants/animations";

type Direction = "up" | "down" | "left" | "right" | "none";

interface FadeInProps extends Omit<HTMLMotionProps<"div">, "variants"> {
  children: ReactNode;
  direction?: Direction;
  delay?: number;
  duration?: number;
  className?: string;
  once?: boolean;
  amount?: number;
}

const directionVariants = {
  up: fadeUpVariants,
  down: fadeDownVariants,
  left: fadeLeftVariants,
  right: fadeRightVariants,
  none: fadeVariants,
};

/**
 * FadeIn Animation Component
 * Wraps content with fade animation triggered on scroll
 * Replaces: tj-fade-anim from the original template
 *
 * @example
 * <FadeIn direction="up" delay={0.2}>
 *   <Card>Content</Card>
 * </FadeIn>
 */
export const FadeIn = forwardRef<HTMLDivElement, FadeInProps>(
  (
    {
      children,
      direction = "up",
      delay = 0,
      duration,
      className,
      once = true,
      amount = 0.2,
      ...props
    },
    ref
  ) => {
    const variants = directionVariants[direction];

    // Override transition if custom delay/duration provided
    const customVariants = {
      hidden: variants.hidden,
      visible: {
        ...variants.visible,
        transition: {
          ...variants.visible.transition,
          delay,
          ...(duration && { duration }),
        },
      },
    };

    return (
      <motion.div
        ref={ref}
        initial="hidden"
        whileInView="visible"
        viewport={{ once, amount }}
        variants={customVariants}
        className={className}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

FadeIn.displayName = "FadeIn";

export default FadeIn;
