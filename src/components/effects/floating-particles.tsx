"use client";

import { useMemo, useState, useEffect } from "react";
import { motion } from "framer-motion";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}

function seededValue(seed: number): number {
  const x = Math.sin(seed * 12.9898 + seed * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function createParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, i) => {
    const base = i + 1;
    return {
      id: i,
      x: Math.round(seededValue(base * 1.1) * 10000) / 100,
      y: Math.round(seededValue(base * 2.3) * 10000) / 100,
      size: Math.round((seededValue(base * 3.7) * 3 + 1) * 100) / 100,
      duration: Math.round((seededValue(base * 4.9) * 4 + 3) * 100) / 100,
      delay: Math.round(seededValue(base * 5.5) * 2 * 100) / 100,
    };
  });
}

export function FloatingParticles({ count = 40 }: { count?: number }) {
  const particles = useMemo(() => createParticles(count), [count]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden
      />
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="pointer-events-none absolute rounded-full bg-brand-purple/40"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
