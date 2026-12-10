import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: number;
  animated?: boolean;
  showWordmark?: boolean;
  theme?: "dark" | "light";
}

/**
 * 8SYSTEM Figure-8 / Infinity Emblem (SVG + optional path-draw animation).
 */
export function Logo8System({
  className,
  size = 36,
  animated = false,
  showWordmark = false,
  theme = "dark",
}: LogoProps) {
  const id = `g8-${theme}-${size}`;
  const isLight = theme === "light";

  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id={id} x1="16" y1="12" x2="104" y2="108" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isLight ? "#0284C7" : "#22D3EE"} />
            <stop offset="48%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
        </defs>
        <path
          d="M60 4 C98 4 116 22 116 60 C116 98 98 116 60 116 C22 116 4 98 4 60 C4 22 22 4 60 4 Z"
          fill={isLight ? "#FFFFFF" : "#0C101B"}
          stroke={isLight ? "#CBD5E1" : "#1E293B"}
          strokeWidth="2.5"
        />
        <ellipse
          cx="60"
          cy="60"
          rx="45"
          ry="17"
          transform="rotate(-24 60 60)"
          stroke={isLight ? "#2563EB" : "#22D3EE"}
          strokeOpacity={isLight ? 0.35 : 0.5}
          strokeWidth="2.2"
        />
        {animated ? (
          <motion.path
            d="M60 60 C41 48 41 24 60 24 C79 24 79 48 60 60 C41 72 41 96 60 96 C79 96 79 72 60 60 Z"
            stroke={`url(#${id})`}
            strokeWidth="11"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0.4 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          />
        ) : (
          <path
            d="M60 60 C41 48 41 24 60 24 C79 24 79 48 60 60 C41 72 41 96 60 96 C79 96 79 72 60 60 Z"
            stroke={`url(#${id})`}
            strokeWidth="11"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
        <circle cx="60" cy="60" r="4.5" fill={isLight ? "#0F172A" : "#F8FAFC"} />
      </svg>
      {showWordmark && (
        <span
          className={cn(
            "font-display font-bold tracking-[0.08em] text-[1.06rem]",
            isLight ? "text-slate-900" : "text-[#F8FAFC]"
          )}
        >
          <span className="text-gradient">8</span>SYSTEM
        </span>
      )}
    </span>
  );
}
