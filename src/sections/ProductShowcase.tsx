import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, Play, RotateCcw, X } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useRelease } from "@/lib/useRelease";
import { cn, prefersReducedMotion } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface ShowcaseItem {
  id: string;
  kind: "video" | "image";
  src: string;
  poster?: string;
  captions?: string;
  badge?: string;
  labelVi: string;
  labelEn: string;
  captionVi: string;
  captionEn: string;
}

const ITEMS: ShowcaseItem[] = [
  {
    id: "demo-nhom8",
    kind: "video",
    src: "./assets/videos/8system-demo-nhom8.mp4",
    poster: "./assets/videos/8system-demo-nhom8-poster.webp",
    captions: "./assets/videos/8system-demo-nhom8-vi.vtt",
    badge: "DEMO 05:37 · v1.3.3",
    labelVi: "Video Demo Nhóm 8",
    labelEn: "Group 8 Full Demo (v1.3.3)",
    captionVi:
      "Video demo đầy đủ bản v1.3.3 của Nhóm 8 — Lập trình nâng cao (2627I_UET.CS2043_3): giới thiệu 4 thành viên, chạy Server & nhiều Client, OOP 3 vai trò, Ví ký quỹ SQLite ACID, Realtime Update 2 Client song song, Phòng chat trực tiếp & Avatar đồng bộ, Proxy Bidding (PriorityQueue), Anti-Sniping +60s, Concurrent Bidding 20 Virtual Threads (26/26 Core / 28 JUnit 5 PASS), Quản trị 7 trạng thái & Nhật ký kiểm toán AuditEntry, TCP Pinggy, Google Cloud OAuth 2.0, Email OTP thật & bộ cài Windows EXE.",
    captionEn:
      "Complete v1.3.3 technical demo by Group 8 (UET-VNU CS2043): team intro, Server + multi-client setup, 3-role OOP security, ACID SQLite Escrow, dual-client Realtime Push, Participant Room Chat & synced Avatars, PriorityQueue Proxy Bidding, +60s Anti-Sniping, 20-thread Concurrent Bidding (26/26 Core / 28 JUnit 5 PASS), 7-state Admin Moderation & Audit Log, Pinggy TCP tunnel, Google Cloud OAuth 2.0 + PKCE, real Email OTP and standalone Windows installer.",
  },
  {
    id: "video",
    kind: "video",
    src: "./assets/videos/8system-demo.mp4",
    poster: "./assets/videos/8system-demo-poster.webp",
    captions: "./assets/videos/8system-subtitles-vi.vtt",
    badge: "FULL HD 60FPS",
    labelVi: "Trailer chính thức",
    labelEn: "Official Launch Trailer",
    captionVi:
      "Video ra mắt chính thức ứng dụng desktop 8SYSTEM Auction OS (107 giây · 60 FPS · Thuyết minh & phụ đề tiếng Việt): từ Cổng xác thực Google OAuth 2.0, Tổng quan Bento, Sàn đấu giá, Phiên đấu trực tiếp với Proxy Bidding & Chống phút chót +60s đến Ví ký quỹ SQLite và Trung tâm Quản trị.",
    captionEn:
      "Official 8SYSTEM Auction OS desktop launch trailer (107s · 60 FPS · Vietnamese narration & subtitles): Google OAuth 2.0 Auth Studio, Bento Dashboard, Marketplace discovery, Live Auction with Proxy Bidding & +60s Anti-Sniping, SQLite Escrow Wallet and Admin Center.",
  },
  {
    id: "teaser",
    kind: "video",
    src: "./assets/videos/8system-teaser-30s.mp4",
    poster: "./assets/videos/8system-demo-poster.webp",
    badge: "30S · 60FPS",
    labelVi: "Teaser 30 giây",
    labelEn: "30s Teaser",
    captionVi:
      "Bản rút gọn 30 giây nhịp độ nhanh giới thiệu trọn vẹn điểm nhấn cốt lõi của ứng dụng desktop 8SYSTEM: đấu giá thời gian thực, Proxy Bidding, chống phút chót +60s và ví ký quỹ SQLite.",
    captionEn:
      "Fast-paced 30-second highlight cut showcasing 8SYSTEM's core desktop capabilities: real-time bidding, Proxy Auto-Bid, +60s Anti-Sniping and SQLite Escrow Wallet.",
  },
  {
    id: "room",
    kind: "image",
    src: "./assets/screenshots/room.webp",
    labelVi: "Phòng đấu trực tiếp",
    labelEn: "Live Auction Room",
    captionVi:
      "Không gian Meridian 3 vùng với dải Live Tape Ticker, sổ phiên có thể thu gọn, thanh tiến trình đếm ngược +60s, đặt giá nhanh và biểu đồ Trading AreaChart thời gian thực.",
    captionEn:
      "Meridian 3-zone auction cockpit with Live Tape Ticker ribbon, collapsible order book, +60s anti-sniping countdown gauge, direct bidding and real-time Trading AreaChart.",
  },
  {
    id: "dashboard",
    kind: "image",
    src: "./assets/screenshots/dashboard.webp",
    labelVi: "Tổng quan Bento",
    labelEn: "Bento Dashboard",
    captionVi:
      "Bảng điều khiển tổng hợp 4 KPI trực tiếp từ máy chủ, phiên đấu nổi bật, danh sách sắp kết thúc, danh mục sản phẩm và dòng hoạt động đặt giá gần nhất.",
    captionEn:
      "Real-time Bento Grid dashboard with 4 live KPIs, featured lot spotlight, ending-soon tracker, category tiles and recent floor activity.",
  },
  {
    id: "catalogue",
    kind: "image",
    src: "./assets/screenshots/catalogue.webp",
    labelVi: "Sàn đấu giá",
    labelEn: "Marketplace Grid",
    captionVi:
      "Lưới thẻ sản phẩm ảo hóa 3 cột thích ứng theo kích thước màn hình, lọc nhanh theo trạng thái (Đang đấu · Sắp mở · Đã thanh toán), phân loại và xem ảnh sản phẩm thực tế.",
    captionEn:
      "Responsive 3-column virtualized Marketplace card grid with quick status chips (Live · Upcoming · Paid), category filters and seller-uploaded photos.",
  },
  {
    id: "wallet",
    kind: "image",
    src: "./assets/screenshots/wallet.webp",
    labelVi: "Ví ký quỹ SQLite",
    labelEn: "SQLite Escrow Wallet",
    captionVi:
      "Không gian ví toàn trang với thẻ ảo 8SYSTEM Escrow, nạp/rút VND mô phỏng an toàn (UUID idempotent), theo dõi Số dư · Đang ký quỹ · Khả dụng và sổ cái 100 giao dịch gần nhất.",
    captionEn:
      "Full-page fintech escrow workspace featuring the 8SYSTEM Escrow card, idempotent VND deposit/withdraw, Balance · Held · Available tracking and a filterable 100-entry ledger.",
  },
  {
    id: "history",
    kind: "image",
    src: "./assets/screenshots/history.webp",
    labelVi: "Lịch sử & Kiểm toán",
    labelEn: "History & JSON Audit",
    captionVi:
      "Tra cứu toàn bộ nhật ký trả giá công khai theo từng phiên, phân biệt rõ lượt đặt thủ công với Proxy Auto-Bid, tên hiển thị đồng bộ và xuất báo cáo JSON 1 chạm.",
    captionEn:
      "Full auction history & audit archive distinguishing manual bids from Proxy Auto-Bids with synced display names and one-click JSON export.",
  },
  {
    id: "login",
    kind: "image",
    src: "./assets/screenshots/login.webp",
    labelVi: "Đăng nhập & OAuth",
    labelEn: "Auth Studio & OAuth",
    captionVi:
      "Cổng xác thực thương mại với cửa sổ Fluent không viền, thanh chuyển đổi Đăng nhập / Tạo tài khoản, Google OAuth 2.0 + PKCE và chỉ báo trạng thái máy chủ trực tuyến.",
    captionEn:
      "Frameless Fluent Auth Studio with segmented Sign-In / Register tabs, Google OAuth 2.0 + PKCE, architecture Bento highlights and live server status telemetry.",
  },
  {
    id: "room-light",
    kind: "image",
    src: "./assets/screenshots/room-light.webp",
    labelVi: "Chế độ Sáng (Light)",
    labelEn: "Fluent Light Mode",
    captionVi:
      "Chuyển đổi tức thì giữa Auction OS Dark (#03050B) và Fluent Light (#F3F6FB) có độ tương phản cao, kèm biểu ngữ cảnh báo vượt giá và trung tâm thông báo trực tiếp.",
    captionEn:
      "Instant switching between Auction OS Dark (#03050B) and high-contrast Fluent Light (#F3F6FB), complete with live outbid banners and Notification Center.",
  },
  {
    id: "admin",
    kind: "image",
    src: "./assets/screenshots/admin.webp",
    labelVi: "Quản trị hệ thống",
    labelEn: "Admin Center",
    captionVi:
      "Trung tâm điều hành dành riêng cho Quản trị viên: 4 chỉ số toàn sàn, tìm kiếm & khóa/mở khóa tài khoản người dùng và bảng điều phối đóng sớm / hủy phiên.",
    captionEn:
      "Admin-only Command Center with 4 live platform KPIs, account directory with lock/unlock controls and active auction moderation.",
  },
];

const IMAGE_ITEMS = ITEMS.filter((item) => item.kind === "image");

export function ProductShowcase() {
  const { lang, t } = useI18n();
  const release = useRelease();
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxImgIdx, setLightboxImgIdx] = useState<number | null>(null);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [videoEnded, setVideoEnded] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const onOpenVideo = () => {
      setActiveIdx(0);
      setVideoEnded(false);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.currentTime = 0;
          videoRef.current.play().then(() => setVideoPlaying(true)).catch(() => {});
        }
      }, 350);
    };
    window.addEventListener("8system:open-demo-video", onOpenVideo);
    return () => window.removeEventListener("8system:open-demo-video", onOpenVideo);
  }, []);

  useEffect(() => {
    if (lightboxImgIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxImgIdx(null);
      else if (e.key === "ArrowLeft") {
        setLightboxImgIdx((prev) =>
          prev === null ? null : (prev + IMAGE_ITEMS.length - 1) % IMAGE_ITEMS.length
        );
      } else if (e.key === "ArrowRight") {
        setLightboxImgIdx((prev) => (prev === null ? null : (prev + 1) % IMAGE_ITEMS.length));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxImgIdx]);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current || !frameRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        frameRef.current,
        {
          rotateX: 10,
          scale: 0.94,
          y: 34,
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

  const handleSelectTab = (idx: number) => {
    if (ITEMS[activeIdx].kind === "video" && idx !== activeIdx && videoRef.current) {
      videoRef.current.pause();
      setVideoPlaying(false);
    }
    setActiveIdx(idx);
    if (ITEMS[idx].kind === "video") {
      setVideoPlaying(false);
      setVideoEnded(false);
    }
  };

  const handleStartVideo = () => {
    if (!videoRef.current) return;
    setVideoEnded(false);
    videoRef.current.play().then(() => setVideoPlaying(true)).catch(() => {});
  };

  const handleReplayVideo = () => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = 0;
    setVideoEnded(false);
    videoRef.current.play().then(() => setVideoPlaying(true)).catch(() => {});
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion() || (ITEMS[activeIdx].kind === "video" && videoPlaying)) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 4, ry: x * 5 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  const active = ITEMS[activeIdx];
  const openActiveLightbox = () => {
    if (active.kind !== "image") return;
    const imgIdx = IMAGE_ITEMS.findIndex((item) => item.id === active.id);
    if (imgIdx >= 0) setLightboxImgIdx(imgIdx);
  };

  return (
    <section ref={sectionRef} id="showcase" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1200px] px-5">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#22D3EE]">
            {t(`Giao diện & Video thực tế · v${release.version}`, `Real Desktop Interface & Video · v${release.version}`)}
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#F8FAFC] sm:text-5xl">
            {t("Thiết kế tập trung vào từng phiên đấu.", "Built for clarity under the clock.")}
          </h2>
          <p className="mt-4 text-base text-[#94A3B8]">
            {t(
              "Video và ảnh chụp trực tiếp từ ứng dụng desktop JavaFX 8SYSTEM Auction OS bản mới nhất — 100% giao diện thực tế, không dùng ảnh giả lập.",
              "Video and screenshots captured directly from the latest 8SYSTEM Auction OS JavaFX desktop build — 100% real interface, zero mockups."
            )}
          </p>
        </div>

        {/* Media Switcher Tabs */}
        <div
          role="tablist"
          aria-label={t("Video và màn hình ứng dụng", "Walkthrough video and application screens")}
          className="mt-10 flex flex-wrap justify-center gap-2"
        >
          {ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={activeIdx === idx}
              onClick={() => handleSelectTab(idx)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-sm font-medium transition-all duration-200",
                activeIdx === idx
                  ? item.kind === "video"
                    ? "border-[#22D3EE]/70 bg-gradient-to-r from-[#2563EB]/25 to-[#22D3EE]/20 text-[#F8FAFC] shadow-[0_0_24px_-6px_rgba(34,211,238,0.65)]"
                    : "border-[#2563EB]/70 bg-[#2563EB]/15 text-[#F8FAFC] shadow-[0_0_24px_-6px_rgba(37,99,235,0.65)]"
                  : "border-[#1E293B] bg-[#0C101B] text-[#94A3B8] hover:border-[#334155] hover:text-[#F8FAFC]"
              )}
            >
              {item.kind === "video" && (
                <Play className="h-3.5 w-3.5 fill-current text-[#22D3EE]" />
              )}
              <span>{lang === "vi" ? item.labelVi : item.labelEn}</span>
            </button>
          ))}
        </div>

        {/* Floating 3D Application Window */}
        <div className="relative mx-auto mt-10 max-w-[1080px]">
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
                <span>8SYSTEM · {lang === "vi" ? active.labelVi : active.labelEn}</span>
              </div>
              {active.kind === "image" ? (
                <button
                  type="button"
                  onClick={openActiveLightbox}
                  aria-label={t("Phóng to ảnh", "Zoom screenshot")}
                  className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-[#94A3B8] transition-colors hover:bg-white/5 hover:text-[#F8FAFC]"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{t("Phóng to", "Zoom")}</span>
                </button>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22D3EE]/35 bg-[#22D3EE]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#22D3EE]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]" />
                  {active.badge ?? "FULL HD 60FPS"}
                </span>
              )}
            </div>

            {/* Viewport */}
            {active.kind === "video" ? (
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#03050B]">
                <video
                  key={active.id}
                  ref={videoRef}
                  src={active.src}
                  poster={active.poster}
                  controls={videoPlaying || videoEnded}
                  playsInline
                  preload="metadata"
                  onPlay={() => {
                    setVideoPlaying(true);
                    setVideoEnded(false);
                    resetTilt();
                  }}
                  onPause={() => setVideoPlaying(false)}
                  onEnded={() => {
                    setVideoPlaying(false);
                    setVideoEnded(true);
                  }}
                  className="h-full w-full object-contain"
                >
                  {active.captions && (
                    <track
                      kind="captions"
                      src={active.captions}
                      srcLang="vi"
                      label="Tiếng Việt"
                    />
                  )}
                </video>

                {!videoPlaying && (
                  <button
                    type="button"
                    onClick={videoEnded ? handleReplayVideo : handleStartVideo}
                    aria-label={
                      videoEnded
                        ? t("Xem lại video giới thiệu", "Replay walkthrough video")
                        : t("Phát video giới thiệu", "Play walkthrough video")
                    }
                    className="group absolute inset-0 flex flex-col items-center justify-center bg-[#03050B]/35 backdrop-blur-[1px] transition-colors hover:bg-[#03050B]/20"
                  >
                    <span className="flex h-20 w-20 items-center justify-center rounded-full border border-[#22D3EE]/60 bg-gradient-to-br from-[#2563EB] to-[#7C3AED] text-white shadow-[0_0_50px_-6px_rgba(34,211,238,0.85)] transition-transform duration-300 group-hover:scale-108">
                      {videoEnded ? (
                        <RotateCcw className="h-8 w-8" />
                      ) : (
                        <Play className="ml-1 h-8 w-8 fill-current" />
                      )}
                    </span>
                    <span className="mt-4 rounded-full border border-[#1E293B] bg-[#080B14]/90 px-4 py-1.5 font-mono text-xs font-medium text-[#F8FAFC] shadow-lg backdrop-blur-md">
                      {videoEnded
                        ? t(`Xem lại ${active.labelVi.toLowerCase()}`, `Replay ${active.labelEn}`)
                        : t(`Phát ${active.labelVi} 8SYSTEM v${release.version}`, `Play 8SYSTEM v${release.version} ${active.labelEn}`)}
                    </span>
                  </button>
                )}
              </div>
            ) : (
              <div
                onClick={openActiveLightbox}
                className="relative aspect-[16/10] w-full cursor-zoom-in overflow-hidden bg-[#03050B]"
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={active.id}
                    src={active.src}
                    alt={lang === "vi" ? active.labelVi : active.labelEn}
                    initial={{ opacity: 0, scale: 1.012 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.28 }}
                    className="h-full w-full object-contain"
                  />
                </AnimatePresence>
              </div>
            )}
          </div>

          <p className="mx-auto mt-6 max-w-2xl text-center text-sm text-[#94A3B8]">
            {lang === "vi" ? active.captionVi : active.captionEn}
          </p>
        </div>
      </div>

      {/* Lightbox Modal (Screenshots) */}
      <AnimatePresence>
        {lightboxImgIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImgIdx(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] max-w-[92vw]"
            >
              <button
                type="button"
                onClick={() => setLightboxImgIdx(null)}
                aria-label={t("Đóng", "Close")}
                className="absolute -top-12 right-0 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1E293B] bg-[#0C101B] text-[#F8FAFC] hover:border-[#334155]"
              >
                <X className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setLightboxImgIdx((lightboxImgIdx + IMAGE_ITEMS.length - 1) % IMAGE_ITEMS.length)
                }
                aria-label={t("Ảnh trước", "Previous")}
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1E293B] bg-[#0C101B]/90 text-[#F8FAFC] hover:border-[#334155]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() => setLightboxImgIdx((lightboxImgIdx + 1) % IMAGE_ITEMS.length)}
                aria-label={t("Ảnh tiếp", "Next")}
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1E293B] bg-[#0C101B]/90 text-[#F8FAFC] hover:border-[#334155]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              <img
                src={IMAGE_ITEMS[lightboxImgIdx].src}
                alt={
                  lang === "vi"
                    ? IMAGE_ITEMS[lightboxImgIdx].labelVi
                    : IMAGE_ITEMS[lightboxImgIdx].labelEn
                }
                className="max-h-[82vh] max-w-full rounded-xl border border-[#1E293B] object-contain shadow-2xl"
              />
              <p className="mt-3 text-center text-sm text-[#94A3B8]">
                {lang === "vi"
                  ? IMAGE_ITEMS[lightboxImgIdx].captionVi
                  : IMAGE_ITEMS[lightboxImgIdx].captionEn}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
