"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { forwardRef, type ReactNode } from "react";
import {
  slideLeftVariants,
  slideRightVariants,
  slideUpVariants,
  defaultViewport,
} from "@/lib/constants/animations";

type Direction = "left" | "right" | "up";

interface SlideInProps extends Omit<HTMLMotionProps<"div">, "variants"> {
  children: ReactNode;
  direction?: Direction;
  delay?: number;
  duration?: number;
  className?: string;
  once?: boolean;
  amount?: number;
}

const directionVariants = {
  left: slideLeftVariants,
  right: slideRightVariants,
  up: slideUpVariants,
};

/**
 * SlideIn Animation Component
 * Slides content in from specified direction
 * Replaces: tj-slide-left, tj-slide-right from the original template
 *
 * @example
 * <SlideIn direction="left" delay={0.2}>
 *   <Image src="..." />
 * </SlideIn>
 */
export const SlideIn = forwardRef<HTMLDivElement, SlideInProps>(
  (
    {
      children,
      direction = "left",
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

SlideIn.displayName = "SlideIn";

export default SlideIn;
