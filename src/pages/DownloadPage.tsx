import React, { Suspense, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  Check,
  Copy,
  Download,
  ExternalLink,
  HardDrive,
  Monitor,
  ShieldCheck,
} from "lucide-react";
import { Logo8System } from "@/components/Logo8System";
import { MagneticButton } from "@/components/MagneticButton";
import { SpotlightCard } from "@/components/SpotlightCard";
import { formatBytesMB, formatReleaseDate } from "@/data/release";
import { useI18n } from "@/lib/i18n";
import { useRelease } from "@/lib/useRelease";
import { isLowEndDevice, prefersReducedMotion } from "@/lib/utils";

const EnergyCore3D = React.lazy(() => import("@/components/EnergyCore3D"));

export function DownloadPage() {
  const { lang, t } = useI18n();
  const release = useRelease();
  const [copied, setCopied] = useState(false);
  const [enable3D, setEnable3D] = useState(false);

  useEffect(() => {
    if (!prefersReducedMotion() && !isLowEndDevice()) setEnable3D(true);
  }, []);

  const copySha = () => {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(release.sha256).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <div className="pt-[108px] pb-20">
      <div className="mx-auto max-w-[1200px] px-5">
        {/* Header */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#22D3EE]">
              {t("Trung tâm phân phối phần mềm", "Software Distribution Center")}
            </span>
            <h1 className="mt-3 font-display text-4xl font-bold text-[#F8FAFC] sm:text-5xl">
              {t("Tải xuống ", "Download ")}
              <span className="text-gradient">8SYSTEM</span>
            </h1>
            <p className="mt-4 max-w-xl text-base text-[#94A3B8]">
              {t(
                "Bộ cài đặt Windows 64-bit độc lập (jpackage + Inno Setup 6), tích hợp sẵn Java Runtime và JavaFX 21. Không cần cài IDE hay mã nguồn.",
                "Standalone Windows 64-bit installer (jpackage + Inno Setup 6) with Java Runtime and JavaFX 21 bundled. No IDE or source code required."
              )}
            </p>
          </div>
          <div className="flex justify-center lg:col-span-4">
            <div className="relative h-52 w-52">
              {enable3D ? (
                <Suspense fallback={<Logo8System size={110} animated />}>
                  <EnergyCore3D compact className="h-full w-full" />
                </Suspense>
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <Logo8System size={110} animated />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Main Distribution Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Primary Installer Card */}
          <SpotlightCard animatedBorder className="p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center gap-4">
              <img
                src="./assets/images/logo-256.png"
                alt="8SYSTEM App Icon"
                width={56}
                height={56}
                className="rounded-2xl border border-[#1E293B]"
              />
              <div>
                <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
                  8SYSTEM for Windows
                </h2>
                <p className="text-sm text-[#94A3B8]">
                  Windows 10 / 11 (64-bit) · Inno Setup Installer
                </p>
              </div>
            </div>

            <div className="mt-7">
              {release.published && release.url ? (
                <MagneticButton size="lg" href={release.url} rel="noopener noreferrer" className="w-full">
                  <Download className="h-5 w-5" />
                  <span>
                    {t("Tải xuống", "Download")} {release.file}
                  </span>
                </MagneticButton>
              ) : (
                <div className="rounded-xl border border-amber-500/35 bg-amber-500/[0.08] p-4 text-sm text-amber-200">
                  <div className="flex items-center gap-2 font-semibold text-amber-100">
                    <AlertTriangle className="h-4 w-4" />
                    {t(
                      "Bộ cài đã build sẵn — đang chờ phát hành lên GitHub Releases",
                      "Installer built locally — awaiting GitHub Releases publication"
                    )}
                  </div>
                  <p className="mt-1.5 text-xs text-amber-200/80">
                    {t(
                      "Liên kết tải trực tiếp sẽ tự động kích hoạt ngay sau khi bản phát hành v" +
                        release.version +
                        " được đẩy lên GitHub Releases.",
                      "The direct download button activates automatically as soon as v" +
                        release.version +
                        " is published to GitHub Releases."
                    )}
                  </p>
                </div>
              )}
            </div>

            {/* Metadata table */}
            <dl className="mt-7 grid grid-cols-1 gap-3 border-t border-[#1E293B] pt-6 text-sm sm:grid-cols-2">
              <div className="rounded-xl border border-[#1E293B] bg-[#060913] p-3.5">
                <dt className="text-xs text-[#64748B]">{t("Phiên bản mới nhất", "Latest Version")}</dt>
                <dd className="mt-1 font-mono font-semibold text-[#F8FAFC]">v{release.version}</dd>
              </div>
              <div className="rounded-xl border border-[#1E293B] bg-[#060913] p-3.5">
                <dt className="text-xs text-[#64748B]">{t("Dung lượng EXE", "Installer Size")}</dt>
                <dd className="mt-1 font-mono font-semibold text-[#F8FAFC]">
                  {formatBytesMB(release.size)}
                </dd>
              </div>
              <div className="rounded-xl border border-[#1E293B] bg-[#060913] p-3.5">
                <dt className="text-xs text-[#64748B]">{t("Ngày phát hành", "Release Date")}</dt>
                <dd className="mt-1 font-medium text-[#F8FAFC]">
                  {formatReleaseDate(release.date, lang)}
                </dd>
              </div>
              <div className="rounded-xl border border-[#1E293B] bg-[#060913] p-3.5">
                <dt className="text-xs text-[#64748B]">{t("Chữ ký số", "Code Signing")}</dt>
                <dd className="mt-1 font-medium text-[#94A3B8]">
                  {release.signed
                    ? t("Đã ký số", "Signed")
                    : t("Chưa ký số (xác minh SHA-256)", "Unsigned (verify SHA-256)")}
                </dd>
              </div>
            </dl>

            {/* SHA-256 Checksum */}
            <div id="verify" className="mt-6">
              <div className="flex items-center justify-between">
                <h3 className="inline-flex items-center gap-2 text-sm font-semibold text-[#F8FAFC]">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  {t("Mã kiểm tra toàn vẹn SHA-256", "SHA-256 Integrity Checksum")}
                </h3>
                <button
                  type="button"
                  onClick={copySha}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#1E293B] bg-[#060913] px-2.5 py-1 text-xs font-medium text-[#CBD5E1] hover:border-[#334155]"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? t("Đã sao chép", "Copied") : t("Sao chép", "Copy")}
                </button>
              </div>
              <div className="mt-2.5 break-all rounded-xl border border-[#1E293B] bg-[#060913] p-3.5 font-mono text-xs text-[#22D3EE]">
                {release.sha256}
              </div>
              <pre className="mt-2.5 overflow-x-auto rounded-xl border border-[#1E293B] bg-[#060913] p-3 font-mono text-xs text-[#94A3B8]">
                <code>Get-FileHash .\{release.file} -Algorithm SHA256</code>
              </pre>
            </div>
          </SpotlightCard>

          {/* Right Column: Requirements + Install Steps */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <SpotlightCard className="p-6">
              <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
                {t("Yêu cầu cấu hình", "System Requirements")}
              </h2>
              <ul className="mt-4 divide-y divide-[#1E293B] text-sm">
                {[
                  [t("Hệ điều hành", "OS"), "Windows 10 / 11 (64-bit)"],
                  [t("Kiến trúc CPU", "Architecture"), "x86_64"],
                  ["RAM", t("Tối thiểu 2 GB (khuyên 4 GB)", "2 GB min (4 GB rec.)")],
                  [t("Ổ đĩa trống", "Disk Space"), "~200 MB"],
                  [t("Độ phân giải", "Display"), "1024 × 720+"],
                  ["Java / IDE", t("Không cần cài thêm", "Not required (bundled)")],
                ].map(([k, v], i) => (
                  <li key={i} className="flex items-center justify-between py-2.5">
                    <span className="text-[#94A3B8]">{k}</span>
                    <span className="font-medium text-[#F8FAFC]">{v}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>

            <SpotlightCard className="p-6">
              <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
                {t("Hướng dẫn cài đặt", "Installation Guide")}
              </h2>
              <ol className="mt-4 space-y-3 text-sm text-[#94A3B8]">
                <li>
                  <strong className="text-[#F8FAFC]">1.</strong>{" "}
                  {t(
                    "Tải tệp EXE và đối chiếu mã SHA-256 trên PowerShell.",
                    "Download the EXE and verify its SHA-256 in PowerShell."
                  )}
                </li>
                <li>
                  <strong className="text-[#F8FAFC]">2.</strong>{" "}
                  {t(
                    "Chạy trình cài đặt (chọn More info → Run anyway nếu SmartScreen nhắc), chọn thư mục và shortcut. Không cần quyền Administrator.",
                    "Run setup (More info → Run anyway if SmartScreen prompts), choose folder & shortcut. No Admin privileges needed."
                  )}
                </li>
                <li>
                  <strong className="text-[#F8FAFC]">3.</strong>{" "}
                  {t(
                    "Mở 8System từ Desktop/Start Menu và đăng nhập bằng Google hoặc tài khoản riêng.",
                    "Launch 8System from Desktop/Start Menu and sign in with Google or your account."
                  )}
                </li>
                <li>
                  <strong className="text-[#F8FAFC]">4.</strong>{" "}
                  {t(
                    "Nâng cấp phiên bản mới giữ nguyên %APPDATA%\\8System; gỡ cài đặt qua Windows Settings → Apps.",
                    "Upgrades preserve %APPDATA%\\8System; uninstall cleanly via Windows Settings → Apps."
                  )}
                </li>
              </ol>
            </SpotlightCard>
          </div>
        </div>

        {/* Release Notes + Previous Versions */}
        <SpotlightCard className="mt-6 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
                {t("Ghi chú phát hành v" + release.version, "Release Notes v" + release.version)}
              </h2>
              <p className="mt-1 text-sm text-[#94A3B8]">
                {t(
                  "Giao diện Auction OS toàn diện (Dark/Light, Meridian Live Room, Bento Dashboard, Ví ký quỹ toàn trang), bộ ảnh sản phẩm studio, video hướng dẫn mới, biểu tượng Squircle Win32 và trình tự cập nhật 1 chạm có xác thực SHA-256.",
                  "Full Auction OS desktop redesign (Dark/Light, Meridian Live Room, Bento Dashboard, full-page Escrow Wallet), luxury studio gallery assets, new in-app walkthrough video, Win32 Squircle icon and SHA-256 verified single-hop updater."
                )}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/changelog"
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#1E293B] bg-[#060913] px-4 text-sm font-medium text-[#F8FAFC] hover:border-[#334155]"
              >
                <Monitor className="h-4 w-4 text-[#22D3EE]" />
                {t("Xem Changelog đầy đủ", "Full Changelog")}
              </Link>
              {release.releasesPageUrl && (
                <a
                  href={release.releasesPageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#1E293B] bg-[#060913] px-4 text-sm font-medium text-[#F8FAFC] hover:border-[#334155]"
                >
                  <HardDrive className="h-4 w-4 text-[#7C3AED]" />
                  {t("Phiên bản cũ (GitHub Releases)", "Older Versions (GitHub Releases)")}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </SpotlightCard>
      </div>
    </div>
  );
}
