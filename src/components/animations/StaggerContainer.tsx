"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { forwardRef, type ReactNode } from "react";
import {
  staggerContainerVariants,
  staggerFastContainerVariants,
  staggerSlowContainerVariants,
} from "@/lib/constants/animations";

type Speed = "fast" | "normal" | "slow";

export interface StaggerContainerProps extends Omit<HTMLMotionProps<"div">, "variants"> {
  children: ReactNode;
  speed?: Speed;
  delay?: number;
  staggerDelay?: number;
  className?: string;
  once?: boolean;
  amount?: number;
}

const speedVariants = {
  fast: staggerFastContainerVariants,
  normal: staggerContainerVariants,
  slow: staggerSlowContainerVariants,
};

/**
 * StaggerContainer Animation Component
 * Container that staggers the animation of its children
 * Use with FadeIn, ScaleIn, etc. as children
 *
 * @example
 * <StaggerContainer speed="normal" staggerDelay={0.1}>
 *   <FadeIn><Card /></FadeIn>
 *   <FadeIn><Card /></FadeIn>
 *   <FadeIn><Card /></FadeIn>
 * </StaggerContainer>
 */
export const StaggerContainer = forwardRef<HTMLDivElement, StaggerContainerProps>(
  (
    {
      children,
      speed = "normal",
      delay = 0,
      staggerDelay,
      className,
      once = true,
      amount = 0.2,
      ...props
    },
    ref
  ) => {
    const variants = speedVariants[speed];

    const customVariants = {
      hidden: variants.hidden,
      visible: {
        ...variants.visible,
        transition: {
          ...variants.visible.transition,
          delayChildren: delay + (variants.visible.transition?.delayChildren || 0),
          staggerChildren: staggerDelay ?? variants.visible.transition?.staggerChildren ?? 0.1,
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

StaggerContainer.displayName = "StaggerContainer";

export default StaggerContainer;
