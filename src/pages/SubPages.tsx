import { Link } from "react-router-dom";
import { BookOpen, Bug, Download, ExternalLink } from "lucide-react";
import { SpotlightCard } from "@/components/SpotlightCard";
import { formatReleaseDate } from "@/data/release";
import { useI18n } from "@/lib/i18n";
import { useRelease } from "@/lib/useRelease";

export function ChangelogPage() {
  const { lang, t } = useI18n();
  const release = useRelease();

  return (
    <div className="pt-[108px] pb-20">
      <div className="mx-auto max-w-[900px] px-5">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#22D3EE]">
          Semantic Versioning
        </span>
        <h1 className="mt-3 font-display text-4xl font-bold text-[#F8FAFC] sm:text-5xl">
          {t("Nhật ký thay đổi", "Changelog")}
        </h1>

        <SpotlightCard className="mt-10 p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">v{release.version}</h2>
            <span className="rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-xs text-emerald-300">
              {t("Mới nhất", "Latest")}
            </span>
            <span className="text-sm text-[#64748B]">{formatReleaseDate(release.date, lang)}</span>
          </div>
          <ul className="mt-6 space-y-3 text-sm leading-relaxed text-[#94A3B8]">
            <li>
              <span className="mr-2 rounded bg-[#22D3EE]/20 px-2 py-0.5 font-mono text-xs text-[#22D3EE]">
                MEDIA &amp; GALLERY
              </span>
              {t(
                "Cập nhật bộ ảnh sản phẩm studio cao cấp cho toàn bộ phân loại (Nghệ thuật · Điện tử · Phương tiện) và video hướng dẫn tương tác quay trực tiếp từ giao diện Auction OS mới nhất.",
                "Upgraded studio-grade product gallery assets across all categories (Art · Electronics · Vehicles) and a new live-recorded Auction OS in-app walkthrough video."
              )}
            </li>
            <li>
              <span className="mr-2 rounded bg-[#2563EB]/20 px-2 py-0.5 font-mono text-xs text-[#60A5FA]">
                AUCTION OS UI
              </span>
              {t(
                "Thiết kế lại toàn diện giao diện desktop theo chuẩn Windows 11 Fluent không viền: thanh điều hướng thu gọn thông minh, Phòng đấu Meridian 3 vùng kèm Live Tape Ticker, biểu đồ Trading AreaChart, Tổng quan Bento Grid, Sàn đấu giá thẻ 3 cột, Ví ký quỹ toàn trang, Lịch sử JSON, chế độ Auction OS Dark / Fluent Light và Trung tâm Quản trị Admin.",
                "Complete frameless Windows 11 Fluent desktop redesign: collapsible navigation rail, 3-zone Meridian Live Auction Room with Live Tape Ticker and Trading AreaChart, Bento Dashboard, 3-column Marketplace Grid, full-page SQLite Escrow Wallet, JSON Audit History, Dark/Light themes and Admin Command Center."
              )}
            </li>
            <li>
              <span className="mr-2 rounded bg-emerald-500/20 px-2 py-0.5 font-mono text-xs text-emerald-300">
                UPDATER &amp; ICON
              </span>
              {t(
                "Biểu tượng Desktop Squircle 32-bit chuẩn Win32 đồng bộ đa nền tảng và cơ chế tự cập nhật 1 lần nhảy thẳng lên bản mới nhất có xác thực SHA-256, giữ nguyên thư mục cài đặt tùy chỉnh.",
                "Native 32-bit Win32 Squircle desktop icon unified across app and web, plus single-hop SHA-256 verified auto-updater preserving custom install directories."
              )}
            </li>
            <li>
              <span className="mr-2 rounded bg-[#7C3AED]/20 px-2 py-0.5 font-mono text-xs text-[#C4B5FD]">
                CORE ENGINE
              </span>
              {t(
                "Bảo toàn 100% lõi thời gian thực Java 21 Virtual Threads, Google OAuth 2.0 + PKCE, Proxy Bidding, chống phút chót +60s, ví ký quỹ SQLite ACID và tự phát hiện máy chủ qua HTTPS.",
                "Preserves the full real-time Java 21 Virtual Threads engine, Google OAuth 2.0 + PKCE, Proxy Bidding, +60s anti-sniping, ACID SQLite escrow wallet and HTTPS endpoint discovery."
              )}
            </li>
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/download"
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#2563EB] px-4 text-sm font-medium text-white hover:bg-[#1D4ED8]"
            >
              <Download className="h-4 w-4" />
              {t("Tải xuống v" + release.version, "Download v" + release.version)}
            </Link>
          </div>
        </SpotlightCard>
      </div>
    </div>
  );
}

export function SupportPage() {
  const { t } = useI18n();
  const release = useRelease();

  return (
    <div className="pt-[108px] pb-20">
      <div className="mx-auto max-w-[1000px] px-5">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#22D3EE]">
          {t("Trung tâm hỗ trợ", "Help Center")}
        </span>
        <h1 className="mt-3 font-display text-4xl font-bold text-[#F8FAFC] sm:text-5xl">
          {t("Hỗ trợ & Khắc phục sự cố", "Support & Troubleshooting")}
        </h1>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          <SpotlightCard className="p-6">
            <Bug className="h-6 w-6 text-[#22D3EE]" />
            <h2 className="mt-4 font-display text-lg font-bold text-[#F8FAFC]">
              {t("Báo lỗi kỹ thuật", "Report an Issue")}
            </h2>
            <p className="mt-2 text-sm text-[#94A3B8]">
              {t(
                "Gửi mô tả lỗi, phiên bản ứng dụng và ảnh màn hình qua GitHub Issues.",
                "Share steps to reproduce, app version and screenshots on GitHub Issues."
              )}
            </p>
            {release.issuesUrl && (
              <a
                href={release.issuesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#22D3EE] hover:underline"
              >
                GitHub Issues <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </SpotlightCard>

          <SpotlightCard className="p-6">
            <Download className="h-6 w-6 text-[#2563EB]" />
            <h2 className="mt-4 font-display text-lg font-bold text-[#F8FAFC]">
              {t("Cài đặt & Xác minh", "Install & Verify")}
            </h2>
            <p className="mt-2 text-sm text-[#94A3B8]">
              {t(
                "Kiểm tra mã SHA-256, yêu cầu cấu hình và hướng dẫn nâng cấp tại chỗ.",
                "Verify SHA-256 checksum, system requirements and in-place upgrades."
              )}
            </p>
            <Link
              to="/download"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#22D3EE] hover:underline"
            >
              {t("Tới trang Tải xuống", "Go to Download Center")}
            </Link>
          </SpotlightCard>

          <SpotlightCard className="p-6">
            <BookOpen className="h-6 w-6 text-[#7C3AED]" />
            <h2 className="mt-4 font-display text-lg font-bold text-[#F8FAFC]">
              {t("Nhật ký phiên bản", "Release Notes")}
            </h2>
            <p className="mt-2 text-sm text-[#94A3B8]">
              {t(
                "Theo dõi các thay đổi và cải tiến qua từng phiên bản phát hành.",
                "Review changes and fixes across published releases."
              )}
            </p>
            <Link
              to="/changelog"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#22D3EE] hover:underline"
            >
              {t("Xem Changelog", "View Changelog")}
            </Link>
          </SpotlightCard>
        </div>

        <div className="mt-12 space-y-8 text-sm leading-relaxed text-[#94A3B8]">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
              {t('1. Xử lý khi báo "Không kết nối được máy chủ"', '1. Fixing "Cannot reach server"')}
            </h2>
            <p className="mt-2">
              {t(
                "Mở mục Cài đặt kết nối máy chủ trên màn hình đăng nhập để nhập địa chỉ host:port của máy chủ đang chạy, hoặc lưu cấu hình cố định cho tài khoản Windows tại %APPDATA%\\8System\\client.properties:",
                "Expand Server connection settings on the sign-in screen to enter host:port, or save a persistent override in %APPDATA%\\8System\\client.properties:"
              )}
            </p>
            <pre className="mt-3 overflow-x-auto rounded-xl border border-[#1E293B] bg-[#0C101B] p-4 font-mono text-xs text-[#22D3EE]">
              <code>{`server.host=your-server.example.com\nserver.port=5050`}</code>
            </pre>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
              {t("2. Sự cố đăng nhập Google OAuth", "2. Google OAuth Troubleshooting")}
            </h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>
                {t(
                  "Hoàn tất chọn tài khoản trong cửa sổ trình duyệt trong vòng 2 phút.",
                  "Complete Google account selection in the browser within 2 minutes."
                )}
              </li>
              <li>
                {t(
                  "8SYSTEM mở tạm cổng loopback nội bộ 127.0.0.1 để nhận mã phản hồi, không cần mở cổng tường lửa ra Internet.",
                  "8SYSTEM binds a temporary local loopback port on 127.0.0.1; no inbound internet port is required."
                )}
              </li>
              <li>
                {t(
                  "Nếu Google OAuth Consent Screen của máy chủ đang ở chế độ Testing, tài khoản Google cần nằm trong danh sách Test Users hoặc ứng dụng OAuth cần được Publish lên Production.",
                  "If the server's Google Cloud OAuth Consent Screen is in Testing mode, accounts must be listed as Test Users or the OAuth app must be published to Production."
                )}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PrivacyPage() {
  const { lang, t } = useI18n();
  const release = useRelease();

  return (
    <div className="pt-[108px] pb-20">
      <div className="mx-auto max-w-[820px] px-5 text-sm leading-relaxed text-[#94A3B8]">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#22D3EE]">
          {t("Pháp lý", "Legal")}
        </span>
        <h1 className="mt-3 font-display text-4xl font-bold text-[#F8FAFC]">
          {t("Chính sách bảo mật", "Privacy Policy")}
        </h1>
        <p className="mt-2 text-xs text-[#64748B]">
          {t("Cập nhật:", "Last updated:")} {formatReleaseDate(release.date, lang)}
        </p>

        <div className="mt-8 space-y-6">
          <section>
            <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
              {t("1. Dữ liệu được thu thập", "1. Data Collected")}
            </h2>
            <p className="mt-2">
              {t(
                "8SYSTEM chỉ lưu tên đăng nhập, vai trò, tên hiển thị, mật khẩu băm PBKDF2-HMAC-SHA256 (salt ngẫu nhiên 16 byte), địa chỉ email xác minh (khi bật OTP hoặc đăng nhập Google) và dữ liệu phiên đấu giá / ví mô phỏng trong cơ sở dữ liệu SQLite phía máy chủ. Website tĩnh chỉ lưu lựa chọn ngôn ngữ trong localStorage và không dùng bộ theo dõi quảng cáo.",
                "8SYSTEM stores username, role, display name, PBKDF2-HMAC-SHA256 hashed password (16-byte random salt), verified email (when OTP or Google Sign-In is used) and auction/simulated wallet records in the server SQLite database. This static website only stores language preference in localStorage with no ad trackers."
              )}
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
              {t("2. Đăng nhập Google OAuth 2.0", "2. Google OAuth 2.0")}
            </h2>
            <p className="mt-2">
              {t(
                "8SYSTEM sử dụng trình duyệt hệ thống và PKCE (S256) với phạm vi tối thiểu openid, email, profile. Ứng dụng không bao giờ tiếp cận mật khẩu Google, không lưu access/refresh token trên máy người dùng và không truy cập Gmail hay Google Drive.",
                "8SYSTEM uses your system browser and PKCE (S256) requesting only openid, email and profile. It never sees your Google password, never stores access/refresh tokens locally and never accesses Gmail or Drive."
              )}
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
              {t("3. Dữ liệu cục bộ trên Windows", "3. Local Data on Windows")}
            </h2>
            <p className="mt-2">
              {t(
                "Ứng dụng chỉ ghi tệp chương trình vào thư mục cài đặt và đọc cấu hình tùy chọn tại %APPDATA%\\8System\\client.properties. Không lưu mật khẩu hay token trên ổ đĩa.",
                "Only program files in the install folder and optional %APPDATA%\\8System\\client.properties are stored locally. No passwords or tokens are written to disk."
              )}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

export function TermsPage() {
  const { lang, t } = useI18n();
  const release = useRelease();

  return (
    <div className="pt-[108px] pb-20">
      <div className="mx-auto max-w-[820px] px-5 text-sm leading-relaxed text-[#94A3B8]">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#22D3EE]">
          {t("Pháp lý", "Legal")}
        </span>
        <h1 className="mt-3 font-display text-4xl font-bold text-[#F8FAFC]">
          {t("Điều khoản sử dụng", "Terms of Use")}
        </h1>
        <p className="mt-2 text-xs text-[#64748B]">
          {t("Cập nhật:", "Last updated:")} {formatReleaseDate(release.date, lang)}
        </p>

        <div className="mt-8 space-y-6">
          <section>
            <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
              {t("1. Mục đích phần mềm & Ví mô phỏng", "1. Software Scope & Simulated Wallet")}
            </h2>
            <p className="mt-2">
              {t(
                "8SYSTEM do Nhóm 8 (UET-VNU) phát triển cho mục đích học tập và trình diễn sàn đấu giá thời gian thực. Mọi khoản nạp/rút, giữ ký quỹ và thanh toán đều là tiền ảo mô phỏng, không có giá trị quy đổi tiền thật.",
                "8SYSTEM is developed by Group 8 (UET-VNU) for educational and real-time auction demonstration purposes. All wallet balances, escrow holds and payments are simulated virtual currency with no real monetary value."
              )}
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
              {t("2. Quy tắc sử dụng & Miễn trừ trách nhiệm", "2. Acceptable Use & Disclaimer")}
            </h2>
            <p className="mt-2">
              {t(
                "Không tải lên nội dung vi phạm pháp luật hoặc gây gián đoạn máy chủ. Phần mềm được cung cấp theo nguyên trạng (AS IS) không kèm bảo đảm thương mại.",
                "Do not upload unlawful content or disrupt server operations. The software is provided AS IS without commercial warranty."
              )}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
