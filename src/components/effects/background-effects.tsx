"use client";

import { motion } from "framer-motion";
import { useMouseParallax } from "@/hooks/use-mouse-parallax";

export function BackgroundEffects() {
  const parallax = useMouseParallax(0.015);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="grid-texture absolute inset-0 opacity-50" />

      <motion.div
        className="absolute -left-1/4 top-0 h-[600px] w-[600px] rounded-full opacity-40 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(124, 92, 255, 0.5) 0%, transparent 70%)",
          x: parallax.x * 2,
          y: parallax.y * 2,
        }}
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute -right-1/4 top-1/3 h-[500px] w-[500px] rounded-full opacity-30 blur-[100px]"
        style={{
          background:
            "radial-gradient(circle, rgba(91, 140, 255, 0.4) 0%, transparent 70%)",
          x: parallax.x * -1.5,
          y: parallax.y * -1.5,
        }}
        animate={{
          scale: [1.1, 1, 1.1],
          opacity: [0.25, 0.4, 0.25],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full opacity-25 blur-[90px]"
        style={{
          background:
            "radial-gradient(circle, rgba(192, 132, 252, 0.35) 0%, transparent 70%)",
        }}
        animate={{
          x: [0, 30, 0],
          y: [0, -20, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
