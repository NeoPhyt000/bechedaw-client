"use client";

import { MotionConfig, motion } from "motion/react";

type Props = { children: React.ReactNode; className?: string; delay?: number };

// Slides its content up a little the first time it is scrolled into view.
// reducedMotion="user" turns the movement off for people who asked their device for less motion.
export function Reveal({ children, className, delay = 0 }: Props) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={className}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.45, delay, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
