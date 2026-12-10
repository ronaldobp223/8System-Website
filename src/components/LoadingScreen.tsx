import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { prefersReducedMotion } from "@/lib/utils";

const SESSION_KEY = "8system-intro-shown";

/**
 * Brief, non-blocking startup sequence shown once per browser session (~850ms).
 * Respects prefers-reduced-motion and never artificially delays returning visitors.
 */
export function LoadingScreen() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    if (prefersReducedMotion()) return false;
    try {
      return sessionStorage.getItem(SESSION_KEY) !== "1";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!visible) return;
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // ignore
    }
    const timer = window.setTimeout(() => setVisible(false), 920);
    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#03050B]"
          aria-hidden="true"
        >
          {/* Ambient energy core glow */}
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1.15, opacity: 0.45 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="pointer-events-none absolute h-64 w-64 rounded-full bg-gradient-to-tr from-[#2563EB]/40 via-[#7C3AED]/35 to-[#22D3EE]/30 blur-3xl"
          />

          <div className="relative flex flex-col items-center gap-5">
            {/* Converging particles + Figure-8 trace */}
            <svg width="88" height="88" viewBox="0 0 120 120" fill="none">
              <defs>
                <linearGradient id="intro-grad" x1="16" y1="12" x2="104" y2="108" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#22D3EE" />
                  <stop offset="50%" stopColor="#2563EB" />
                  <stop offset="100%" stopColor="#7C3AED" />
                </linearGradient>
              </defs>
              {/* Converging dots */}
              {[
                { x: 18, y: 20 },
                { x: 102, y: 24 },
                { x: 16, y: 96 },
                { x: 104, y: 94 },
              ].map((pt, i) => (
                <motion.circle
                  key={i}
                  r="2.5"
                  fill={i % 2 === 0 ? "#22D3EE" : "#7C3AED"}
                  initial={{ cx: pt.x, cy: pt.y, opacity: 0.9 }}
                  animate={{ cx: 60, cy: 60, opacity: 0 }}
                  transition={{ duration: 0.48, ease: "easeIn" }}
                />
              ))}
              {/* Outer orbit trace */}
              <motion.ellipse
                cx="60"
                cy="60"
                rx="48"
                ry="18"
                transform="rotate(-24 60 60)"
                stroke="#22D3EE"
                strokeWidth="2"
                strokeOpacity="0.65"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.7 }}
                transition={{ duration: 0.65, ease: "easeOut" }}
              />
              {/* Figure-8 infinity trace */}
              <motion.path
                d="M60 60 C41 48 41 24 60 24 C79 24 79 48 60 60 C41 72 41 96 60 96 C79 96 79 72 60 60 Z"
                stroke="url(#intro-grad)"
                strokeWidth="10"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.circle
                cx="60"
                cy="60"
                r="4.5"
                fill="#F8FAFC"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.35, duration: 0.25 }}
              />
            </svg>

            <motion.div
              initial={{ opacity: 0, y: 8, letterSpacing: "0.28em" }}
              animate={{ opacity: 1, y: 0, letterSpacing: "0.18em" }}
              transition={{ delay: 0.26, duration: 0.45, ease: "easeOut" }}
              className="font-display text-lg font-bold text-[#F8FAFC]"
            >
              <span className="text-gradient">8</span>SYSTEM
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
