import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { cn, prefersReducedMotion } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface ScreenItem {
  id: string;
  src: string;
  labelVi: string;
  labelEn: string;
  captionVi: string;
  captionEn: string;
}

const SCREENS: ScreenItem[] = [
  {
    id: "room",
    src: "./assets/screenshots/room.webp",
    labelVi: "Phòng đấu trực tiếp",
    labelEn: "Live Auction Room",
    captionVi:
      "Danh mục phiên bên trái; giá cao nhất, người dẫn đầu, đồng hồ chốt phiên và ô đặt giá trực tiếp bên phải.",
    captionEn:
      "Auction catalogue on the left; live highest bid, leader, closing timer and direct bid panel on the right.",
  },
  {
    id: "login",
    src: "./assets/screenshots/login.webp",
    labelVi: "Đăng nhập & Google OAuth",
    labelEn: "Sign-In & Google OAuth",
    captionVi:
      "Đăng nhập bằng tài khoản riêng hoặc Google OAuth 2.0, kèm chỉ báo trạng thái máy chủ trực tuyến.",
    captionEn:
      "Sign in with your own account or Google OAuth 2.0, with a live server connectivity indicator.",
  },
  {
    id: "catalogue",
    src: "./assets/screenshots/catalogue.webp",
    labelVi: "Danh mục & Ảnh sản phẩm",
    labelEn: "Catalogue & Photos",
    captionVi:
      "Lọc theo phân loại (Điện tử, Nghệ thuật, Phương tiện), trạng thái, từ khóa và xem ảnh sản phẩm người bán tải lên.",
    captionEn:
      "Filter by category (Electronics, Art, Vehicles), status, keywords and inspect seller-uploaded photos.",
  },
  {
    id: "history",
    src: "./assets/screenshots/history.webp",
    labelVi: "Biểu đồ giá & Lịch sử",
    labelEn: "Price Chart & History",
    captionVi:
      "Biểu đồ diễn biến giá theo thời gian thực, lịch sử đặt giá công khai với tên hiển thị đồng bộ và nút xuất JSON.",
    captionEn:
      "Real-time timestamp price chart, public bid history with synced display names and one-click JSON export.",
  },
  {
    id: "wallet",
    src: "./assets/screenshots/wallet.webp",
    labelVi: "Ví ký quỹ SQLite",
    labelEn: "SQLite Escrow Wallet",
    captionVi:
      "Nạp/rút VND mô phỏng, theo dõi Số dư · Đang giữ (ký quỹ) · Khả dụng và 100 giao dịch gần nhất.",
    captionEn:
      "Deposit/withdraw simulated VND, monitor Balance · Held (Escrow) · Available and the last 100 transactions.",
  },
];

export function ProductShowcase() {
  const { lang, t } = useI18n();
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current || !frameRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        frameRef.current,
        {
          rotateX: 11,
          scale: 0.93,
          y: 36,
          transformPerspective: 1600,
        },
        {
          rotateX: 0,
          scale: 1,
          y: 0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            end: "center 55%",
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion()) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 5, ry: x * 6 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  const active = SCREENS[activeIdx];

  return (
    <section ref={sectionRef} id="showcase" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1200px] px-5">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#22D3EE]">
            {t("Giao diện ứng dụng thực tế", "Real Desktop Interface")}
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#F8FAFC] sm:text-5xl">
            {t("Thiết kế tập trung vào từng phiên đấu.", "Built for clarity under the clock.")}
          </h2>
          <p className="mt-4 text-base text-[#94A3B8]">
            {t(
              "Ảnh chụp trực tiếp từ ứng dụng JavaFX 8SYSTEM trong quy trình kiểm thử tự động — không sử dụng giao diện giả lập.",
              "Captured directly from the real JavaFX 8SYSTEM application during automated UI verification — zero mocked dashboards."
            )}
          </p>
        </div>

        {/* Screen Switcher Tabs */}
        <div
          role="tablist"
          aria-label={t("Màn hình ứng dụng", "Application screens")}
          className="mt-10 flex flex-wrap justify-center gap-2"
        >
          {SCREENS.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={activeIdx === idx}
              onClick={() => setActiveIdx(idx)}
              className={cn(
                "rounded-xl border px-4 py-2 text-sm font-medium transition-all duration-200",
                activeIdx === idx
                  ? "border-[#2563EB]/70 bg-[#2563EB]/15 text-[#F8FAFC] shadow-[0_0_24px_-6px_rgba(37,99,235,0.65)]"
                  : "border-[#1E293B] bg-[#0C101B] text-[#94A3B8] hover:border-[#334155] hover:text-[#F8FAFC]"
              )}
            >
              {lang === "vi" ? s.labelVi : s.labelEn}
            </button>
          ))}
        </div>

        {/* Floating 3D Application Window */}
        <div className="relative mx-auto mt-10 max-w-[1040px]">
          {/* Ambient glow behind window */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-6 -inset-y-4 rounded-3xl bg-gradient-to-tr from-[#2563EB]/30 via-[#7C3AED]/20 to-[#22D3EE]/20 blur-3xl opacity-75"
          />

          <div
            ref={frameRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={resetTilt}
            style={{
              transform: `perspective(1600px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition: "transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            className="relative overflow-hidden rounded-2xl border border-[#1E293B] bg-[#0C101B] shadow-[0_40px_120px_-30px_rgba(0,0,0,0.95)]"
          >
            {/* Window Chrome */}
            <div className="flex h-10 items-center justify-between border-b border-[#1E293B] bg-[#080B14] px-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#334155]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#334155]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#334155]" />
              </div>
              <div className="flex items-center gap-2 font-mono text-xs text-[#94A3B8]">
                <img src="./assets/icons/favicon-32.png" alt="" width={14} height={14} className="rounded" />
                <span>8system · {lang === "vi" ? active.labelVi : active.labelEn}</span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIdx(activeIdx)}
                aria-label={t("Phóng to ảnh", "Zoom screenshot")}
                className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-[#94A3B8] transition-colors hover:bg-white/5 hover:text-[#F8FAFC]"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{t("Phóng to", "Zoom")}</span>
              </button>
            </div>

            {/* Viewport */}
            <div
              onClick={() => setLightboxIdx(activeIdx)}
              className="relative aspect-[1240/790] w-full cursor-zoom-in overflow-hidden bg-[#060913]"
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={active.id}
                  src={active.src}
                  alt={lang === "vi" ? active.labelVi : active.labelEn}
                  initial={{ opacity: 0, scale: 1.015 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.3 }}
                  className="h-full w-full object-contain"
                />
              </AnimatePresence>
            </div>
          </div>

          <p className="mx-auto mt-6 max-w-2xl text-center text-sm text-[#94A3B8]">
            {lang === "vi" ? active.captionVi : active.captionEn}
          </p>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] max-w-[92vw]"
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label={t("Đóng", "Close")}
                className="absolute -top-12 right-0 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1E293B] bg-[#0C101B] text-[#F8FAFC] hover:border-[#334155]"
              >
                <X className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx + SCREENS.length - 1) % SCREENS.length)}
                aria-label={t("Ảnh trước", "Previous")}
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1E293B] bg-[#0C101B]/90 text-[#F8FAFC] hover:border-[#334155]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx + 1) % SCREENS.length)}
                aria-label={t("Ảnh tiếp", "Next")}
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1E293B] bg-[#0C101B]/90 text-[#F8FAFC] hover:border-[#334155]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              <img
                src={SCREENS[lightboxIdx].src}
                alt={lang === "vi" ? SCREENS[lightboxIdx].labelVi : SCREENS[lightboxIdx].labelEn}
                className="max-h-[82vh] max-w-full rounded-xl border border-[#1E293B] object-contain shadow-2xl"
              />
              <p className="mt-3 text-center text-sm text-[#94A3B8]">
                {lang === "vi" ? SCREENS[lightboxIdx].captionVi : SCREENS[lightboxIdx].captionEn}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
