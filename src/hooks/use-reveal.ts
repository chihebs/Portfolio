"use client";

import { useEffect, useRef } from "react";
import { registerGsapPlugins, gsap } from "@/animations/gsap-setup";

export function useReveal<T extends HTMLElement = HTMLDivElement>(
  options?: gsap.TweenVars
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    registerGsapPlugins();
    const el = ref.current;
    if (!el) return;

    gsap.fromTo(
      el,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
        ...options,
      }
    );
  }, [options]);

  return ref;
}
