"use client";

import { motion } from "framer-motion";
import { Fragment, useMemo, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { easings } from "@/lib/constants/animations";

type Variant = "chars" | "words" | "lines";

interface TextRevealProps {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  once?: boolean;
  amount?: number;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span" | "div";
}

/**
 * TextReveal Animation Component
 * Animates text by characters, words, or lines
 * Replaces: tj-split-text-1 through tj-split-text-5 from the original template
 *
 * @example
 * <TextReveal variant="words" as="h1">
 *   Transform Your Business
 * </TextReveal>
 */
export function TextReveal({
  children,
  variant = "words",
  className,
  delay = 0,
  stagger = 0.03,
  duration = 0.5,
  once = true,
  amount = 0.5,
  as: Component = "div",
}: TextRevealProps) {
  const isString = typeof children === "string";

  // Split text based on variant
  const elements = useMemo(() => {
    if (!isString) return [];
    const text = children as string;
    switch (variant) {
      case "chars":
        return text.split("").map((char, i) => ({
          key: `char-${i}`,
          content: char === " " ? "\u00A0" : char,
        }));
      case "words":
        return text.split(" ").map((word, i) => ({
          key: `word-${i}`,
          content: word,
        }));
      case "lines":
        return text.split("\n").map((line, i) => ({
          key: `line-${i}`,
          content: line,
        }));
      default:
        return [{ key: "text", content: text }];
    }
  }, [children, variant, isString]);

  // If children is not a string, render it directly with fade animation
  if (!isString) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once, amount }}
        transition={{ duration, delay, ease: easings.smooth }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: variant === "lines" ? 50 : 20,
      rotateX: variant === "chars" ? 90 : 0,
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration,
        ease: easings.smooth,
      },
    },
  };

  const MotionComponent = motion[Component];

  return (
    <MotionComponent
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={containerVariants}
      className={cn("overflow-hidden", className)}
      style={{ display: "inline-block" }}
    >
      {elements.map(({ key, content }, i) => (
        <Fragment key={key}>
          <motion.span
            variants={itemVariants}
            style={{
              display: "inline-block",
              whiteSpace: variant === "words" ? "pre" : "normal",
            }}
          >
            {content}
          </motion.span>
          {/* Real space between words so search engines and screen readers read separate words */}
          {variant === "words" && i < elements.length - 1 ? " " : null}
        </Fragment>
      ))}
    </MotionComponent>
  );
}

export default TextReveal;
