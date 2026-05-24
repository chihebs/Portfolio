"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import Lenis from "lenis";

function resetScrollStyles() {
  const html = document.documentElement;
  const body = document.body;

  html.classList.remove("lenis", "lenis-smooth", "lenis-stopped");
  body.classList.remove("lenis", "lenis-smooth", "lenis-stopped");

  html.style.overflow = "";
  html.style.height = "";
  body.style.overflow = "";
  body.style.height = "";
  body.style.position = "";
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const disableSmoothScroll =
    pathname.startsWith("/admin") ||
    pathname.startsWith("/login") ||
    pathname.startsWith("/test-db");

  useEffect(() => {
    if (disableSmoothScroll) {
      resetScrollStyles();
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    document.documentElement.classList.add("lenis", "lenis-smooth");

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      resetScrollStyles();
    };
  }, [disableSmoothScroll, pathname]);

  return children;
}
