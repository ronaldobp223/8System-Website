import { motion } from "framer-motion";
import {
  Bot,
  Clock,
  FileJson,
  Filter,
  ImagePlus,
  ShieldCheck,
  Wallet,
  Zap,
} from "lucide-react";
import { SpotlightCard } from "@/components/SpotlightCard";
import { useI18n } from "@/lib/i18n";

export function BentoFeatures() {
  const { t } = useI18n();

  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1200px] px-5">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#22D3EE]">
            {t("Kiến trúc & Tính năng thực tế", "Real Capabilities")}
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#F8FAFC] sm:text-5xl">
            {t(
              "Mọi module cốt lõi của một sàn đấu giá hiện đại.",
              "Every core module of a modern auction floor."
            )}
          </h2>
          <p className="mt-4 text-base text-[#94A3B8]">
            {t(
              "Tất cả tính năng dưới đây đều được kiểm chứng trực tiếp trong mã nguồn Java 21 / JavaFX / SQLite của 8SYSTEM.",
              "Every feature below is directly implemented and verified in 8SYSTEM's Java 21 / JavaFX / SQLite codebase."
            )}
          </p>
        </div>

        {/* Asymmetric Bento Grid (12 cols) */}
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Card 1: Large Horizontal (7 cols) — Real-Time Socket Bidding */}
          <SpotlightCard
            animatedBorder
            glowColor="rgba(37, 99, 235, 0.2)"
            className="md:col-span-7"
          >
            <div className="flex h-full flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#2563EB]/30 bg-[#2563EB]/10 text-[#22D3EE]">
                    <Zap className="h-5 w-5" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    TCP / JSON PUSH
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold text-[#F8FAFC]">
                  {t("Đặt giá thời gian thực đa luồng", "Real-Time Multi-Client Bidding")}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                  {t(
                    "Máy chủ dùng Java Virtual Threads cho từng kết nối TCP. Mọi lượt đặt giá hợp lệ được tuần tự hóa, ghi SQLite và đẩy tức thì tới mọi client đang mở — kèm nhập số tiền thông minh (750.000 / 750000) và chip điền nhanh.",
                    "Powered by Java Virtual Threads per TCP connection. Every valid bid is serialized, committed to SQLite and pushed instantly to all connected clients — with smart VND input parsing and quick-increment chips."
                  )}
                </p>
              </div>
              <div className="mt-6 overflow-hidden rounded-xl border border-[#1E293B] bg-[#03050B]">
                <img
                  src="./assets/screenshots/offer.webp"
                  alt={t("Giao diện đặt giá trực tiếp & Proxy Bidding 8SYSTEM", "8SYSTEM direct & proxy bidding interface")}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
            </div>
          </SpotlightCard>

          {/* Card 2: Vertical (5 cols) — Anti-Sniping +60s */}
          <SpotlightCard
            glowColor="rgba(34, 211, 238, 0.16)"
            className="md:col-span-5"
          >
            <div className="flex h-full flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#22D3EE]/30 bg-[#22D3EE]/10 text-[#22D3EE]">
                  <Clock className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold text-[#F8FAFC]">
                  {t("Chống phút chót (+60s)", "Anti-Sniping (+60s)")}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                  {t(
                    "Đặt giá hợp lệ trong 10 giây cuối sẽ tự động gia hạn thêm 60 giây vào giờ chốt. Nhiều lượt tự động từ cùng một yêu cầu chỉ gia hạn đúng một lần.",
                    "Any valid bid within the final 10 seconds extends closing time by 60 seconds. Multiple proxy bids from one trigger extend only once."
                  )}
                </p>
              </div>

              {/* Animated countdown visual */}
              <div className="mt-6 rounded-xl border border-[#1E293B] bg-[#060913] p-5">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#94A3B8]">
                    {t("Cửa sổ chống snipe", "Snipe window")}
                  </span>
                  <span className="rounded-md border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 font-mono text-xs font-semibold text-amber-300">
                    +60s AUTO
                  </span>
                </div>
                <div className="mt-3 font-mono text-3xl font-bold tracking-tight text-[#F8FAFC]">
                  00:00:<span className="text-amber-300">07</span>
                  <span className="ml-2 text-sm font-normal text-[#22D3EE]">→ 00:01:07</span>
                </div>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#1E293B]">
                  <motion.div
                    initial={{ width: "16%" }}
                    whileInView={{ width: "86%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-gradient-to-r from-[#22D3EE] via-[#2563EB] to-[#7C3AED]"
                  />
                </div>
                <p className="mt-3 text-xs text-[#64748B]">
                  {t(
                    "Bộ lập lịch server kiểm tra mốc đến hạn mỗi 250 ms.",
                    "Server scheduler checks deadlines every 250 ms."
                  )}
                </p>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 3: Vertical (5 cols) — Proxy Bidding */}
          <SpotlightCard
            glowColor="rgba(124, 58, 237, 0.18)"
            className="md:col-span-5"
          >
            <div className="flex h-full flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#7C3AED]/30 bg-[#7C3AED]/10 text-[#A78BFA]">
                  <Bot className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold text-[#F8FAFC]">
                  {t("Đấu giá tự động (Proxy Bidding)", "Proxy Bidding Engine")}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                  {t(
                    "Cài đặt giá trần và bước giá riêng tư. PriorityQueue trên máy chủ tự nâng giá vừa đủ để dẫn đầu mà không vượt trần; cùng trần ưu tiên người đăng ký trước.",
                    "Set a private maximum ceiling and increment. A server-side PriorityQueue bids just enough to lead without exceeding your cap; ties favor earlier registration."
                  )}
                </p>
              </div>

              {/* Priority ladder visual */}
              <div className="mt-6 space-y-2.5 rounded-xl border border-[#1E293B] bg-[#060913] p-4 font-mono text-xs">
                <div className="flex items-center justify-between rounded-lg border border-[#1E293B] bg-[#0C101B] px-3 py-2">
                  <span className="text-[#94A3B8]">Bidder B · Manual</span>
                  <span className="font-semibold text-[#F8FAFC]">120.000 ₫</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-[#7C3AED]/40 bg-[#7C3AED]/10 px-3 py-2">
                  <span className="text-[#C4B5FD]">Bidder A · Auto (+5k)</span>
                  <span className="font-semibold text-[#22D3EE]">125.000 ₫</span>
                </div>
                <div className="flex items-center justify-between px-3 pt-1 text-[11px] text-[#64748B]">
                  <span>{t("Giá trần bảo mật của A", "A's private ceiling")}</span>
                  <span>150.000 ₫</span>
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 4: Large Horizontal (7 cols) — ACID SQLite Escrow Wallet */}
          <SpotlightCard
            animatedBorder
            glowColor="rgba(16, 185, 129, 0.14)"
            className="md:col-span-7"
          >
            <div className="grid h-full grid-cols-1 gap-6 p-6 sm:grid-cols-12 sm:p-8">
              <div className="flex flex-col justify-between sm:col-span-6">
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                    <Wallet className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold text-[#F8FAFC]">
                    {t("Ví ký quỹ SQLite ACID", "ACID SQLite Escrow Wallet")}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                    {t(
                      "Khoản ký quỹ tự động tính theo mức lớn hơn giữa giá đang dẫn đầu và trần tự động. Khi chốt phiên, người thắng thanh toán 1 chạm: trừ ví mua, cộng ví bán trong cùng giao dịch.",
                      "Escrow holds automatically track the greater of your leading bid or active proxy ceiling. Winners settle in one click: buyer debit and seller credit commit atomically."
                    )}
                  </p>
                </div>
                <div className="mt-5 grid grid-cols-3 gap-2 text-center font-mono">
                  <div className="rounded-lg border border-[#1E293B] bg-[#060913] p-2">
                    <div className="text-[10px] text-[#64748B]">{t("SỐ DƯ", "BAL")}</div>
                    <div className="text-xs font-semibold text-[#F8FAFC]">1.0M ₫</div>
                  </div>
                  <div className="rounded-lg border border-amber-500/25 bg-amber-500/5 p-2">
                    <div className="text-[10px] text-amber-300">{t("KÝ QUỸ", "HELD")}</div>
                    <div className="text-xs font-semibold text-amber-200">250k ₫</div>
                  </div>
                  <div className="rounded-lg border border-emerald-500/25 bg-emerald-500/5 p-2">
                    <div className="text-[10px] text-emerald-300">{t("KHẢ DỤNG", "AVAIL")}</div>
                    <div className="text-xs font-semibold text-emerald-200">750k ₫</div>
                  </div>
                </div>
              </div>
              <div className="flex items-center sm:col-span-6">
                <div className="w-full overflow-hidden rounded-xl border border-[#1E293B] bg-[#03050B]">
                  <img
                    src="./assets/screenshots/wallet.webp"
                    alt={t("Không gian ví ký quỹ SQLite 8SYSTEM", "8SYSTEM SQLite escrow wallet workspace")}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 5: Compact (4 cols) — Seller Photo Listings */}
          <SpotlightCard glowColor="rgba(37, 99, 235, 0.16)" className="md:col-span-4">
            <div className="p-6">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#2563EB]/30 bg-[#2563EB]/10 text-[#60A5FA]">
                <ImagePlus className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-[#F8FAFC]">
                {t("Đăng ảnh & Lịch mở nhanh", "Photo Listings & Quick Schedules")}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                {t(
                  "Chọn JPEG/PNG tới 16 MB, client tự thu nhỏ cạnh dài về 1.000 px trước khi gửi. Chọn nhanh Mở ngay · +15 phút / +1 giờ / +24 giờ.",
                  "Pick JPEG/PNG up to 16 MB; the client downsizes to 1,000 px before upload. Quick presets: Open now · +15m / +1h / +24h."
                )}
              </p>
            </div>
          </SpotlightCard>

          {/* Card 6: Compact (4 cols) — Search, Filter & Watchlist */}
          <SpotlightCard glowColor="rgba(34, 211, 238, 0.15)" className="md:col-span-4">
            <div className="p-6">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#22D3EE]/30 bg-[#22D3EE]/10 text-[#22D3EE]">
                <Filter className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-[#F8FAFC]">
                {t("Bộ lọc kết hợp & Theo dõi", "Combined Filters & Watchlist")}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                {t(
                  "Lọc đồng thời theo trạng thái, phân loại (Điện tử · Nghệ thuật · Phương tiện), Của tôi, Đang theo dõi và từ khóa.",
                  "Combine status, category (Electronics · Art · Vehicles), Mine, Watching and keyword search with one-click reset."
                )}
              </p>
            </div>
          </SpotlightCard>

          {/* Card 7: Compact (4 cols) — Chart, JSON Export & Admin */}
          <SpotlightCard glowColor="rgba(124, 58, 237, 0.16)" className="md:col-span-4">
            <div className="p-6">
              <div className="flex items-center gap-2">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#7C3AED]/30 bg-[#7C3AED]/10 text-[#A78BFA]">
                  <FileJson className="h-5 w-5" />
                </div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#1E293B] bg-[#060913] text-[#94A3B8]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-[#F8FAFC]">
                {t("Biểu đồ, Xuất JSON & Quản trị", "Charts, JSON Export & Admin")}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                {t(
                  "Biểu đồ giá trực tiếp, xuất lịch sử đấu giá ra JSON, đổi tên hiển thị đồng bộ toàn sàn và quản trị khóa tài khoản / đóng phiên sớm.",
                  "Live price LineChart, public JSON history export, synced display names and admin controls for early close, cancel and account locking."
                )}
              </p>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
