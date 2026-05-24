"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { useMagnetic } from "@/hooks/use-magnetic";

interface GradientButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "primary" | "outline";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}

export function GradientButton({
  href,
  onClick,
  children,
  variant = "primary",
  className,
  type = "button",
  disabled,
}: GradientButtonProps) {
  const { ref, onMouseMove, onMouseLeave } = useMagnetic(0.2);

  const classes = cn(
    "btn-glow relative inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold transition-all duration-300",
    variant === "primary" &&
      "bg-gradient-to-r from-brand-purple via-brand-blue to-brand-pink text-white shadow-lg shadow-brand-purple/20",
    variant === "outline" &&
      "border border-white/10 bg-white/5 text-white hover:border-brand-purple/50 hover:bg-white/10",
    disabled && "pointer-events-none opacity-50",
    className
  );

  if (href) {
    return (
      <Link
        href={href}
        className={classes}
        ref={ref as React.RefObject<HTMLAnchorElement | null>}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      ref={ref as React.RefObject<HTMLButtonElement | null>}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      {children}
    </button>
  );
}
