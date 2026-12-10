import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn, prefersReducedMotion } from "@/lib/utils";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  rel?: string;
  target?: string;
  disabled?: boolean;
  type?: "button" | "submit";
  "aria-label"?: string;
}

export function MagneticButton({
  children,
  className,
  href,
  onClick,
  variant = "primary",
  size = "md",
  rel,
  target,
  disabled,
  type = "button",
  "aria-label": ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || prefersReducedMotion() || e.pointerType !== "mouse") return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.14;
    setPos({ x: dx, y: dy });
  };

  const reset = () => setPos({ x: 0, y: 0 });

  const styles = cn(
    "inline-flex items-center justify-center gap-2.5 rounded-xl font-medium transition-all duration-200 select-none whitespace-nowrap",
    size === "sm" && "h-9 px-4 text-sm",
    size === "md" && "h-11 px-5 text-[0.95rem]",
    size === "lg" && "h-13 px-7 text-base",
    variant === "primary" &&
      "bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#7C3AED] text-white shadow-[0_0_0_1px_rgba(255,255,255,0.14)_inset,0_12px_32px_-10px_rgba(37,99,235,0.7)] hover:brightness-110",
    variant === "secondary" &&
      "border border-[#1E293B] bg-[#0C101B]/90 text-[#F8FAFC] hover:border-[#334155] hover:bg-[#111827]",
    variant === "ghost" &&
      "text-[#94A3B8] hover:bg-white/5 hover:text-[#F8FAFC]",
    disabled && "pointer-events-none opacity-55",
    className
  );

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 280, damping: 20, mass: 0.4 }}
      className="inline-block"
    >
      {href ? (
        <a href={href} rel={rel} target={target} onClick={onClick} className={styles} aria-label={ariaLabel}>
          {children}
        </a>
      ) : (
        <button type={type} onClick={onClick} disabled={disabled} className={styles} aria-label={ariaLabel}>
          {children}
        </button>
      )}
    </motion.div>
  );
}
