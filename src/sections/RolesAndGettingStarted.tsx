import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Check,
  ChevronDown,
  Download,
  FileDown,
  Globe,
  MonitorCheck,
  Rocket,
  Shield,
  Store,
  User,
} from "lucide-react";
import { SpotlightCard } from "@/components/SpotlightCard";
import { MagneticButton } from "@/components/MagneticButton";
import { Logo8System } from "@/components/Logo8System";
import { useI18n } from "@/lib/i18n";
import { useRelease } from "@/lib/useRelease";
import { cn } from "@/lib/utils";

export function RolesAndGettingStarted() {
  const { t } = useI18n();
  const release = useRelease();
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const roles = [
    {
      icon: User,
      name: t("Người mua (Bidder)", "Bidder"),
      points: [
        t("Nạp ví mô phỏng, đặt giá trực tiếp", "Fund simulated wallet and place direct bids"),
        t("Thiết lập giá trần & bước tự động", "Configure proxy bidding ceiling & increment"),
        t("Theo dõi phiên và thanh toán 1 chạm khi thắng", "Watch lots and settle in one click upon winning"),
      ],
    },
    {
      icon: Store,
      name: t("Người bán (Seller)", "Seller"),
      points: [
        t("Đăng sản phẩm kèm ảnh JPEG/PNG tới 16 MB", "Publish items with JPEG/PNG photos up to 16 MB"),
        t("Sửa hoặc xóa phiên khi chưa có lượt đấu", "Edit or delete listings before the first bid"),
        t("Nhận tiền trực tiếp vào ví khi phiên hoàn tất", "Receive wallet payouts automatically on settlement"),
      ],
    },
    {
      icon: Shield,
      name: t("Quản trị viên (Admin)", "Administrator"),
      points: [
        t("Đóng phiên sớm hoặc hủy phiên (hoàn ký quỹ)", "Close auctions early or cancel and release escrow"),
        t("Tìm kiếm, khóa / mở khóa tài khoản vi phạm", "Search and lock/unlock bidder or seller accounts"),
        t("Chỉ được khởi tạo trực tiếp phía máy chủ", "Provisioned exclusively on the server side"),
      ],
    },
  ];

  const steps = [
    {
      icon: Download,
      title: t("Tải bộ cài", "Download"),
      desc: t("Tải 8System-Setup từ GitHub Releases.", "Get 8System-Setup from GitHub Releases."),
    },
    {
      icon: FileDown,
      title: t("Mở tệp cài đặt", "Open Installer"),
      desc: t("Nhấp đúp .exe (chọn More info → Run anyway nếu SmartScreen hỏi).", "Double-click .exe (More info → Run anyway if SmartScreen prompts)."),
    },
    {
      icon: MonitorCheck,
      title: t("Cài đặt ứng dụng", "Install App"),
      desc: t("Chọn thư mục và shortcut. Không cần quyền Administrator.", "Choose install folder & shortcut. No Admin rights required."),
    },
    {
      icon: Globe,
      title: t("Đăng nhập Google", "Sign In with Google"),
      desc: t("Chọn Tiếp tục với Google để xác thực qua trình duyệt hệ thống.", "Click Continue with Google to sign in via your browser."),
    },
    {
      icon: Rocket,
      title: t("Bắt đầu đấu giá", "Start Bidding"),
      desc: t("Nạp ví mô phỏng, chọn phiên đấu và trải nghiệm.", "Top up simulated wallet, pick a lot and bid."),
    },
  ];

  const faqs = [
    {
      q: t("Tôi có cần cài đặt Java hoặc IDE để chạy 8SYSTEM không?", "Do I need Java or an IDE to run 8SYSTEM?"),
      a: t(
        "Không. Bộ cài Windows đã đóng gói sẵn Java Runtime rút gọn và JavaFX 21. Người dùng chỉ cần cài đặt và mở ứng dụng trực tiếp.",
        "No. The Windows installer bundles a trimmed Java Runtime and JavaFX 21. Just install and launch."
      ),
    },
    {
      q: t("Tiền trong ví 8SYSTEM có phải tiền thật không?", "Is the money in 8SYSTEM real?"),
      a: t(
        "Không. Mọi khoản nạp/rút, giữ ký quỹ và thanh toán đều là tiền ảo mô phỏng (VND) phục vụ học tập và trình diễn, không liên kết ngân hàng.",
        "No. All deposits, withdrawals, escrow holds and payments use simulated virtual VND with no real bank connections."
      ),
    },
    {
      q: t("Nâng cấp lên phiên bản mới có làm mất cấu hình hay dữ liệu không?", "Will upgrading overwrite my settings or data?"),
      a: t(
        "Không. Bộ cài Inno Setup nâng cấp tại chỗ, giữ nguyên cấu hình cá nhân tại %APPDATA%\\8System và toàn bộ dữ liệu tài khoản trên máy chủ.",
        "No. The Inno Setup installer upgrades in place, preserving %APPDATA%\\8System config and all server-side account data."
      ),
    },
    {
      q: t("Vì sao Windows Defender SmartScreen hiển thị cảnh báo?", "Why does Windows Defender SmartScreen warn me?"),
      a: t(
        "Bộ cài phát hành độc lập chưa được ký bằng chứng thư số thương mại. Bạn hãy đối chiếu mã SHA-256 trên trang Tải xuống trước khi chọn More info → Run anyway.",
        "The independent release is currently unsigned. Verify the SHA-256 checksum on the Download page before clicking More info → Run anyway."
      ),
    },
    {
      q: t("8SYSTEM kết nối tới máy chủ như thế nào trên máy tính khác?", "How does 8SYSTEM connect to the server from another PC?"),
      a: t(
        "Khi khởi động, ứng dụng tự kiểm tra địa chỉ máy chủ công khai qua HTTPS (api/server.json) hoặc đọc cấu hình riêng tại %APPDATA%\\8System\\client.properties, đồng thời cho phép nhập địa chỉ máy chủ trong mục Cài đặt kết nối.",
        "On launch, the app checks the published HTTPS endpoint (api/server.json) or %APPDATA%\\8System\\client.properties, and lets you customize host/port in Connection Settings."
      ),
    },
  ];

  return (
    <>
      {/* About / 3 Roles */}
      <section id="about" className="relative py-24 sm:py-28">
        <div className="mx-auto max-w-[1200px] px-5">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#22D3EE]">
              {t("Giới thiệu hệ thống", "System Overview")}
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#F8FAFC] sm:text-5xl">
              {t("Một ứng dụng desktop. Ba vai trò tách biệt.", "One desktop app. Three distinct roles.")}
            </h2>
            <p className="mt-4 text-base text-[#94A3B8]">
              {t(
                "Kiến trúc Client–Server rõ ràng: giao diện JavaFX chạy mượt trên Windows kết nối tới máy chủ trung tâm lưu trữ SQLite.",
                "Clean Client–Server architecture: a responsive JavaFX Windows client connected to a central SQLite-backed server."
              )}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {roles.map((r, i) => {
              const Icon = r.icon;
              return (
                <SpotlightCard key={i} className="p-6 sm:p-7">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#1E293B] bg-[#060913] text-[#22D3EE]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-[#F8FAFC]">{r.name}</h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#94A3B8]">
                    {r.points.map((pt, j) => (
                      <li key={j} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Getting Started (5 steps) */}
      <section className="relative py-24 sm:py-28">
        <div className="mx-auto max-w-[1200px] px-5">
          <div className="mx-auto max-w-2xl text-center">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#22D3EE]">
              {t("Bắt đầu nhanh", "Getting Started")}
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#F8FAFC] sm:text-5xl">
              {t("Sẵn sàng trong 5 bước.", "Up and running in 5 steps.")}
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((s, idx) => {
              const Icon = s.icon;
              return (
                <SpotlightCard key={idx} className="p-5 text-center">
                  <div className="relative mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#1E293B] bg-[#060913] text-[#22D3EE]">
                    <Icon className="h-5 w-5" />
                    <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED] font-mono text-[11px] font-bold text-white">
                      {idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold text-[#F8FAFC]">
                    {s.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">{s.desc}</p>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-[840px] px-5">
          <div className="text-center">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#22D3EE]">
              FAQ
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
              {t("Câu hỏi thường gặp", "Frequently Asked Questions")}
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className={cn(
                    "overflow-hidden rounded-2xl border transition-colors",
                    isOpen
                      ? "border-[#2563EB]/45 bg-[#0C101B]"
                      : "border-[#1E293B] bg-[#0C101B]/60 hover:border-[#334155]"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-medium text-[#F8FAFC]"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 shrink-0 text-[#94A3B8] transition-transform duration-200",
                        isOpen && "rotate-180 text-[#22D3EE]"
                      )}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm leading-relaxed text-[#94A3B8]">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA Band */}
      <section className="py-16">
        <div className="mx-auto max-w-[1200px] px-5">
          <div className="animated-border animated-border-always relative overflow-hidden rounded-3xl px-6 py-14 text-center sm:px-12 sm:py-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[520px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#2563EB]/30 via-[#7C3AED]/25 to-[#22D3EE]/20 blur-3xl"
            />
            <div className="relative z-10 flex flex-col items-center">
              <Logo8System size={56} />
              <h2 className="mt-6 font-display text-3xl font-bold text-[#F8FAFC] sm:text-5xl">
                {t("Sẵn sàng vào phòng đấu 8SYSTEM?", "Ready to enter the 8SYSTEM floor?")}
              </h2>
              <p className="mt-4 max-w-xl text-base text-[#94A3B8]">
                {t(
                  "Tải bộ cài Windows chính thức v" + release.version + " và đăng nhập bằng tài khoản Google của bạn.",
                  "Download the official Windows v" + release.version + " installer and sign in with Google."
                )}
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3.5">
                {release.published && release.url ? (
                  <MagneticButton size="lg" href={release.url} rel="noopener noreferrer">
                    <Download className="h-5 w-5" />
                    <span>{t("Tải cho Windows", "Download for Windows")}</span>
                  </MagneticButton>
                ) : (
                  <MagneticButton size="lg" onClick={() => navigate("/download")}>
                    <Download className="h-5 w-5" />
                    <span>{t("Tới trung tâm tải xuống", "Go to Download Center")}</span>
                  </MagneticButton>
                )}
                <Link
                  to="/download"
                  className="inline-flex h-13 items-center rounded-xl border border-[#1E293B] bg-[#03050B]/80 px-6 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#334155]"
                >
                  {t("Xem mã SHA-256 & Chi tiết", "View SHA-256 & Details")}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
