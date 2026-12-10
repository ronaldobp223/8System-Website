import React, { Suspense, useEffect, useState } from "react";
import { Download } from "lucide-react";
import { Logo8System } from "@/components/Logo8System";
import { SpotlightCard } from "@/components/SpotlightCard";
import { useI18n } from "@/lib/i18n";
import { isLowEndDevice, prefersReducedMotion } from "@/lib/utils";

const EnergyCore3D = React.lazy(() => import("@/components/EnergyCore3D"));

export function BrandPage() {
  const { t } = useI18n();
  const [enable3D, setEnable3D] = useState(false);

  useEffect(() => {
    if (!prefersReducedMotion() && !isLowEndDevice()) setEnable3D(true);
  }, []);

  const palette = [
    { name: "Background", hex: "#03050B" },
    { name: "Surface", hex: "#0C101B" },
    { name: "Electric Blue", hex: "#2563EB" },
    { name: "Neon Purple", hex: "#7C3AED" },
    { name: "Cyber Cyan", hex: "#22D3EE" },
    { name: "Border", hex: "#1E293B" },
  ];

  return (
    <div className="pt-[108px] pb-20">
      <div className="mx-auto max-w-[1200px] px-5">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#22D3EE]">
          {t("Bộ nhận diện thương hiệu", "Brand Identity Kit")}
        </span>
        <h1 className="mt-3 font-display text-4xl font-bold text-[#F8FAFC] sm:text-5xl">
          8SYSTEM Brand & Logo Kit
        </h1>
        <p className="mt-4 max-w-2xl text-base text-[#94A3B8]">
          {t(
            "Biểu tượng số 8 kết hợp dải vô cực (Infinity) — thể hiện tính liên kết, đồng nhất và mở rộng của hệ thống đấu giá thời gian thực.",
            "The Figure-8 Infinity emblem — representing continuous connectivity, real-time synchronization and system scalability."
          )}
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Dark Logo */}
          <SpotlightCard className="p-6">
            <div className="flex h-40 items-center justify-center rounded-xl border border-[#1E293B] bg-[#03050B]">
              <Logo8System size={48} showWordmark theme="dark" />
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="font-display font-semibold text-[#F8FAFC]">
                {t("Logo nền tối (SVG)", "Dark Background (SVG)")}
              </span>
              <a
                href="./assets/icons/logo-dark.svg"
                download="8system-logo-dark.svg"
                className="inline-flex items-center gap-1 text-xs text-[#22D3EE] hover:underline"
              >
                <Download className="h-3.5 w-3.5" /> SVG
              </a>
            </div>
          </SpotlightCard>

          {/* Light Logo */}
          <SpotlightCard className="p-6">
            <div className="flex h-40 items-center justify-center rounded-xl border border-slate-300 bg-[#F8FAFC]">
              <Logo8System size={48} showWordmark theme="light" />
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="font-display font-semibold text-[#F8FAFC]">
                {t("Logo nền sáng (SVG)", "Light Background (SVG)")}
              </span>
              <a
                href="./assets/icons/logo-light.svg"
                download="8system-logo-light.svg"
                className="inline-flex items-center gap-1 text-xs text-[#22D3EE] hover:underline"
              >
                <Download className="h-3.5 w-3.5" /> SVG
              </a>
            </div>
          </SpotlightCard>

          {/* Animated SVG Logo */}
          <SpotlightCard className="p-6">
            <div className="flex h-40 items-center justify-center rounded-xl border border-[#1E293B] bg-[#060913]">
              <Logo8System size={72} animated />
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="font-display font-semibold text-[#F8FAFC]">
                {t("Logo Animation & Mark", "Animated SVG Mark")}
              </span>
              <a
                href="./assets/icons/logo-mark.svg"
                download="8system-mark.svg"
                className="inline-flex items-center gap-1 text-xs text-[#22D3EE] hover:underline"
              >
                <Download className="h-3.5 w-3.5" /> SVG
              </a>
            </div>
          </SpotlightCard>

          {/* 3D Energy Core */}
          <SpotlightCard className="p-6">
            <div className="flex h-44 items-center justify-center rounded-xl border border-[#1E293B] bg-[#03050B]">
              {enable3D ? (
                <Suspense fallback={<Logo8System size={72} animated />}>
                  <EnergyCore3D compact className="h-40 w-40" />
                </Suspense>
              ) : (
                <Logo8System size={72} animated />
              )}
            </div>
            <div className="mt-4 font-display font-semibold text-[#F8FAFC]">
              {t("Lõi năng lượng 3D (WebGL)", "3D Energy Core (WebGL)")}
            </div>
          </SpotlightCard>

          {/* Official Windows App Icon */}
          <SpotlightCard className="p-6">
            <div className="flex h-44 items-center justify-center gap-6 rounded-xl border border-[#1E293B] bg-[#060913]">
              <img
                src="./assets/images/logo-256.png"
                alt="Windows App Icon"
                width={96}
                height={96}
                className="rounded-2xl border border-[#1E293B] shadow-lg"
              />
              <img
                src="./assets/icons/favicon-32.png"
                alt="Favicon 32px"
                width={32}
                height={32}
                className="rounded-md border border-[#1E293B]"
              />
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="font-display font-semibold text-[#F8FAFC]">
                {t("Windows App Icon & Favicon", "Windows App Icon & Favicon")}
              </span>
              <a
                href="./favicon.ico"
                download="8system.ico"
                className="inline-flex items-center gap-1 text-xs text-[#22D3EE] hover:underline"
              >
                <Download className="h-3.5 w-3.5" /> ICO
              </a>
            </div>
          </SpotlightCard>

          {/* Palette */}
          <SpotlightCard className="p-6">
            <div className="grid h-44 grid-cols-3 gap-2">
              {palette.map((c) => (
                <div
                  key={c.hex}
                  className="flex flex-col justify-end rounded-lg border border-white/10 p-2 font-mono text-[10px]"
                  style={{ backgroundColor: c.hex }}
                >
                  <span className="font-semibold text-white drop-shadow">{c.hex}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 font-display font-semibold text-[#F8FAFC]">
              {t("Hệ màu Design System", "Design System Palette")}
            </div>
          </SpotlightCard>
        </div>
      </div>
    </div>
  );
}
