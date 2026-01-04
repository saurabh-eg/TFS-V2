"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { forwardRef, type ReactNode } from "react";
import { scaleVariants, scaleUpVariants } from "@/lib/constants/animations";

interface ScaleInProps extends Omit<HTMLMotionProps<"div">, "variants"> {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  once?: boolean;
  amount?: number;
  bounce?: boolean;
}

/**
 * ScaleIn Animation Component
 * Scales content in with optional bounce effect
 * Replaces: tj-zoom-anim from the original template
 *
 * @example
 * <ScaleIn bounce delay={0.3}>
 *   <Counter value={100} />
 * </ScaleIn>
 */
export const ScaleIn = forwardRef<HTMLDivElement, ScaleInProps>(
  (
    {
      children,
      delay = 0,
      duration,
      className,
      once = true,
      amount = 0.2,
      bounce = false,
      ...props
    },
    ref
  ) => {
    const variants = bounce ? scaleUpVariants : scaleVariants;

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

ScaleIn.displayName = "ScaleIn";

export default ScaleIn;
