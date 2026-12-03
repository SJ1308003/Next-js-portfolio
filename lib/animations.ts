// lib/animations.ts
// Shared Framer Motion variants and GSAP helpers

import { Variants } from "framer-motion";

// ─── Page Transition ─────────────────────────────────────
export const pageTransitionVariants: Variants = {
  initial: { opacity: 0, y: 20 },
  enter: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.19, 1, 0.22, 1] },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: { duration: 0.4, ease: [0.87, 0, 0.13, 1] },
  },
};

// ─── Fade In Up ───────────────────────────────────────────
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay,
      ease: [0.19, 1, 0.22, 1],
    },
  }),
};

// ─── Fade In ─────────────────────────────────────────────
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: (delay = 0) => ({
    opacity: 1,
    transition: { duration: 0.6, delay, ease: "easeOut" },
  }),
};

// ─── Stagger Container ───────────────────────────────────
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

// ─── Stagger Item ─────────────────────────────────────────
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.19, 1, 0.22, 1] },
  },
};

// ─── Clip Reveal ─────────────────────────────────────────
export const clipReveal: Variants = {
  hidden: { clipPath: "inset(0 100% 0 0)" },
  visible: (delay = 0) => ({
    clipPath: "inset(0 0% 0 0)",
    transition: {
      duration: 1.2,
      delay,
      ease: [0.19, 1, 0.22, 1],
    },
  }),
};

// ─── Scale In ────────────────────────────────────────────
export const scaleIn: Variants = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: (delay = 0) => ({
    scale: 1,
    opacity: 1,
    transition: {
      duration: 0.8,
      delay,
      ease: [0.19, 1, 0.22, 1],
    },
  }),
};

// ─── Slide In Left ───────────────────────────────────────
export const slideInLeft: Variants = {
  hidden: { x: -80, opacity: 0 },
  visible: (delay = 0) => ({
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.8,
      delay,
      ease: [0.19, 1, 0.22, 1],
    },
  }),
};

// ─── Text Word Split Variants ────────────────────────────
export const wordReveal: Variants = {
  hidden: { y: "110%" },
  visible: (delay = 0) => ({
    y: "0%",
    transition: {
      duration: 0.8,
      delay,
      ease: [0.19, 1, 0.22, 1],
    },
  }),
};

// ─── Drawer (full-screen menu) ───────────────────────────
export const drawerVariants: Variants = {
  closed: {
    clipPath: "inset(0 0 100% 0)",
    transition: { duration: 0.6, ease: [0.87, 0, 0.13, 1] },
  },
  open: {
    clipPath: "inset(0 0 0% 0)",
    transition: { duration: 0.6, ease: [0.19, 1, 0.22, 1] },
  },
};

// ─── Overlay wipe ─────────────────────────────────────────
export const overlayWipe: Variants = {
  initial: { scaleY: 0, transformOrigin: "top" },
  animate: {
    scaleY: 1,
    transition: { duration: 0.5, ease: [0.87, 0, 0.13, 1] },
  },
  exit: {
    scaleY: 0,
    transformOrigin: "bottom",
    transition: { duration: 0.5, delay: 0.1, ease: [0.87, 0, 0.13, 1] },
  },
};
