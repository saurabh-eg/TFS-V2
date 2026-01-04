/**
 * Animation Constants
 * Framer Motion animation presets matching the original Tekmino template
 */

// Easing functions
export const easings = {
  easeOut: [0, 0, 0.2, 1],
  easeIn: [0.4, 0, 1, 1],
  easeInOut: [0.4, 0, 0.2, 1],
  smooth: [0.16, 1, 0.3, 1],
  bounce: [0.68, -0.55, 0.265, 1.55],
} as const;

// Duration presets
export const durations = {
  fast: 0.3,
  normal: 0.5,
  slow: 0.8,
  slower: 1.2,
} as const;

// Stagger presets
export const staggers = {
  fast: 0.03,
  normal: 0.05,
  slow: 0.1,
} as const;

/**
 * Fade Animation Variants
 * Replaces: tj-fade-anim
 */
export const fadeVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: durations.normal, ease: easings.easeOut },
  },
};

export const fadeUpVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easings.smooth },
  },
};

export const fadeDownVariants = {
  hidden: { opacity: 0, y: -50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easings.smooth },
  },
};

export const fadeLeftVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: easings.smooth },
  },
};

export const fadeRightVariants = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: easings.smooth },
  },
};

/**
 * Scale Animation Variants
 * Replaces: tj-zoom-anim
 */
export const scaleVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: easings.easeOut },
  },
};

export const scaleUpVariants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: easings.bounce },
  },
};

/**
 * Slide Animation Variants
 * Replaces: tj-slide-left, tj-slide-right
 */
export const slideLeftVariants = {
  hidden: { opacity: 0, x: -100 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: easings.smooth },
  },
};

export const slideRightVariants = {
  hidden: { opacity: 0, x: 100 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: easings.smooth },
  },
};

export const slideUpVariants = {
  hidden: { opacity: 0, y: 100 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: easings.smooth },
  },
};

/**
 * Text Reveal Variants
 * Replaces: tj-split-text-1 through tj-split-text-5
 */
export const textRevealVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: staggers.fast,
    },
  },
};

export const charRevealVariants = {
  hidden: { opacity: 0.3, x: -7 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: easings.easeOut },
  },
};

export const wordRevealVariants = {
  hidden: { opacity: 0, y: "100%" },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: easings.smooth },
  },
};

export const clipRevealVariants = {
  hidden: { 
    opacity: 0, 
    clipPath: "inset(0% 100% 0% 0%)" 
  },
  visible: {
    opacity: 1,
    clipPath: "inset(0% 0% 0% 0%)",
    transition: { duration: 0.8, ease: easings.smooth },
  },
};

/**
 * Container Variants (for stagger children)
 */
export const staggerContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: staggers.normal,
      delayChildren: 0.1,
    },
  },
};

export const staggerFastContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: staggers.fast,
      delayChildren: 0.05,
    },
  },
};

export const staggerSlowContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: staggers.slow,
      delayChildren: 0.2,
    },
  },
};

/**
 * Hero Animation Variants
 */
export const heroTitleVariants = {
  hidden: { opacity: 0, y: 80 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: easings.smooth },
  },
};

export const heroSubtitleVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.2, ease: easings.smooth },
  },
};

export const heroButtonVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.4, ease: easings.smooth },
  },
};

export const heroImageVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 50 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 1, delay: 0.3, ease: easings.smooth },
  },
};

/**
 * Card Animation Variants
 */
export const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: easings.easeOut },
  },
};

export const cardHoverVariants = {
  rest: { scale: 1 },
  hover: { 
    scale: 1.02,
    transition: { duration: 0.3, ease: easings.easeOut },
  },
};

/**
 * Marquee Animation (for brand logos)
 */
export const marqueeVariants = {
  animate: {
    x: [0, -1920],
    transition: {
      x: {
        repeat: Infinity,
        repeatType: "loop",
        duration: 30,
        ease: "linear",
      },
    },
  },
};

/**
 * Counter Animation
 */
export const counterVariants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: easings.bounce },
  },
};

/**
 * Page Transition Variants
 */
export const pageTransitionVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: easings.easeOut },
  },
  exit: { 
    opacity: 0, 
    y: -20,
    transition: { duration: 0.3, ease: easings.easeIn },
  },
};

/**
 * Viewport settings for scroll-triggered animations
 */
export const defaultViewport = {
  once: true,
  amount: 0.2,
  margin: "-100px",
};

export const heroViewport = {
  once: true,
  amount: 0.1,
};
