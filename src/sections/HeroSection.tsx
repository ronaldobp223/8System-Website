import React, { Suspense, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Download, HardDrive, Monitor, Play } from "lucide-react";
import { Logo8System } from "@/components/Logo8System";
import { MagneticButton } from "@/components/MagneticButton";
import { useI18n } from "@/lib/i18n";
import { useRelease } from "@/lib/useRelease";
import { formatBytesMB } from "@/data/release";
import { isLowEndDevice, prefersReducedMotion } from "@/lib/utils";

const EnergyCore3D = React.lazy(() => import("@/components/EnergyCore3D"));

export function HeroSection() {
  const { t } = useI18n();
  const release = useRelease();
  const navigate = useNavigate();
  const [enable3D, setEnable3D] = useState(false);

  useEffect(() => {
    if (!prefersReducedMotion() && !isLowEndDevice()) {
      setEnable3D(true);
    }
  }, []);

  const openDemoVideo = () => {
    document.getElementById("showcase")?.scrollIntoView({ behavior: "smooth" });
    window.dispatchEvent(new CustomEvent("8system:open-demo-video"));
  };

  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden pt-[84px] pb-16">
      {/* Background: Tech Grid + Restrained Gradient Spotlights */}
      <div aria-hidden="true" className="bg-tech-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[540px] w-[780px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#2563EB]/25 via-[#7C3AED]/20 to-[#22D3EE]/18 blur-[120px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1200px] grid-cols-1 items-center gap-10 px-5 lg:grid-cols-12 lg:gap-8">
        {/* Left: Copy & CTAs */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <Link
              to="/changelog"
              className="inline-flex items-center gap-2.5 rounded-full border border-[#1E293B] bg-[#0C101B]/90 px-3 py-1.5 text-xs font-medium text-[#94A3B8] transition-colors hover:border-[#334155] hover:text-[#F8FAFC]"
            >
              <span className="rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED] px-2 py-0.5 font-mono text-[11px] font-semibold text-white">
                v{release.version}
              </span>
              <span>
                {t(
                  "Bản phát hành chính thức cho Windows 10/11",
                  "Official Release for Windows 10/11"
                )}
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-[#22D3EE]" />
            </Link>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-[4rem]"
          >
            <span className="block text-[#F8FAFC]">8SYSTEM</span>
            <span className="mt-1.5 block text-gradient">
              {t("Một Hệ Thống. Đấu Giá Thời Gian Thực.", "One System. Real-Time Auctions.")}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.55 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#94A3B8] sm:text-lg"
          >
            {t(
              "Ứng dụng desktop đấu giá trực tuyến kết nối Người mua, Người bán và Quản trị viên trên cùng một sàn đồng bộ từng giây — tích hợp Proxy Bidding, chống phút chót +60s, ví ký quỹ SQLite và đăng nhập Google OAuth 2.0.",
              "A desktop auction platform unifying Bidders, Sellers and Administrators in real time — featuring Proxy Bidding, +60s Anti-Sniping, ACID SQLite Escrow Wallet and Google OAuth 2.0."
            )}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.55 }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            {release.published && release.url ? (
              <MagneticButton size="lg" href={release.url} rel="noopener noreferrer">
                <Download className="h-5 w-5" />
                <span>{t("Tải cho Windows", "Download for Windows")}</span>
              </MagneticButton>
            ) : (
              <MagneticButton size="lg" onClick={() => navigate("/download")}>
                <Download className="h-5 w-5" />
                <span>{t("Tải cho Windows", "Download for Windows")}</span>
              </MagneticButton>
            )}

            <MagneticButton size="lg" variant="secondary" onClick={openDemoVideo}>
              <Play className="h-4 w-4 fill-current text-[#22D3EE]" />
              <span>{t("Xem video giới thiệu", "Watch Walkthrough")}</span>
            </MagneticButton>
          </motion.div>

          {/* Verified release metadata */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.34, duration: 0.5 }}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs text-[#94A3B8]"
          >
            <span className="inline-flex items-center gap-1.5">
              <Monitor className="h-3.5 w-3.5 text-[#22D3EE]" />
              Windows 10 / 11 (64-bit)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <HardDrive className="h-3.5 w-3.5 text-[#2563EB]" />
              {formatBytesMB(release.size)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              {t("Tích hợp sẵn Java Runtime", "Java Runtime Bundled")}
            </span>
          </motion.div>
        </div>

        {/* Right: 3D Energy Core Figure-8 (lazy-loaded Three.js with graceful SVG fallback) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.14, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex items-center justify-center lg:col-span-5"
        >
          <div className="relative h-[320px] w-[320px] sm:h-[400px] sm:w-[400px] lg:h-[440px] lg:w-[440px]">
            {/* Ambient core aura */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-10 rounded-full bg-gradient-to-tr from-[#2563EB]/30 via-[#7C3AED]/25 to-[#22D3EE]/20 blur-3xl"
            />
            {enable3D ? (
              <Suspense
                fallback={
                  <div className="flex h-full w-full items-center justify-center">
                    <Logo8System size={140} animated />
                  </div>
                }
              >
                <EnergyCore3D className="h-full w-full" />
              </Suspense>
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <Logo8System size={160} animated />
              </div>
            )}

            {/* Subtle technical telemetry badges */}
            <div className="pointer-events-none absolute left-0 top-12 hidden rounded-xl border border-[#1E293B] bg-[#0C101B]/90 px-3 py-2 backdrop-blur-md sm:block">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[#22D3EE]">
                TCP / JSON Push
              </div>
              <div className="text-xs font-medium text-[#F8FAFC]">
                {t("Đồng bộ đa client", "Multi-client sync")}
              </div>
            </div>

            <div className="pointer-events-none absolute bottom-12 right-0 hidden rounded-xl border border-[#1E293B] bg-[#0C101B]/90 px-3 py-2 backdrop-blur-md sm:block">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[#7C3AED]">
                OAuth 2.0 + PKCE
              </div>
              <div className="text-xs font-medium text-[#F8FAFC]">
                {t("Đăng nhập Google", "Google Sign-In")}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
