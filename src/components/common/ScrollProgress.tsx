"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Thin accent bar at the top of the viewport showing page scroll progress. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-accent-cyan shadow-[0_0_10px_rgba(34,211,238,0.8)] z-[60] pointer-events-none"
    />
  );
}
