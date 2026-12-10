import { Link } from "react-router-dom";
import { Logo8System } from "@/components/Logo8System";
import { useI18n } from "@/lib/i18n";
import { useRelease } from "@/lib/useRelease";

export function Footer() {
  const { t } = useI18n();
  const release = useRelease();

  return (
    <footer className="mt-24 border-t border-[#1E293B] bg-[#03050B]">
      <div className="mx-auto max-w-[1200px] px-5 py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Logo8System size={32} showWordmark />
            <p className="max-w-xs text-sm leading-relaxed text-[#94A3B8]">
              {t(
                "Sàn đấu giá trực tuyến thời gian thực cho Windows. Phát triển bởi Nhóm 8 (UET-VNU).",
                "Real-time online auction desktop platform for Windows. Built by Group 8 (UET-VNU)."
              )}
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#64748B]">
              {t("Sản phẩm", "Product")}
            </h4>
            <ul className="space-y-2.5 text-sm text-[#94A3B8]">
              <li>
                <Link to="/download" className="transition-colors hover:text-[#F8FAFC]">
                  {t("Tải xuống cho Windows", "Download for Windows")}
                </Link>
              </li>
              <li>
                <Link to="/changelog" className="transition-colors hover:text-[#F8FAFC]">
                  {t("Nhật ký thay đổi", "Changelog")}
                </Link>
              </li>
              <li>
                <Link to="/brand" className="transition-colors hover:text-[#F8FAFC]">
                  {t("Bộ nhận diện thương hiệu", "Brand & Logo Kit")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#64748B]">
              {t("Hỗ trợ", "Support")}
            </h4>
            <ul className="space-y-2.5 text-sm text-[#94A3B8]">
              <li>
                <Link to="/support" className="transition-colors hover:text-[#F8FAFC]">
                  {t("Trung tâm hỗ trợ", "Help Center")}
                </Link>
              </li>
              {release.issuesUrl && (
                <li>
                  <a
                    href={release.issuesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#F8FAFC]"
                  >
                    {t("Báo lỗi (GitHub Issues)", "Report an Issue")}
                  </a>
                </li>
              )}
              {release.releasesPageUrl && (
                <li>
                  <a
                    href={release.releasesPageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#F8FAFC]"
                  >
                    GitHub Releases
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#64748B]">
              {t("Pháp lý", "Legal")}
            </h4>
            <ul className="space-y-2.5 text-sm text-[#94A3B8]">
              <li>
                <Link to="/privacy" className="transition-colors hover:text-[#F8FAFC]">
                  {t("Chính sách bảo mật", "Privacy Policy")}
                </Link>
              </li>
              <li>
                <Link to="/terms" className="transition-colors hover:text-[#F8FAFC]">
                  {t("Điều khoản sử dụng", "Terms of Use")}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[#1E293B] pt-6 text-xs text-[#64748B]">
          <span>
            © {new Date().getFullYear()} 8SYSTEM · {t("Nhóm 8", "Group 8")}
          </span>
          <Link
            to="/changelog"
            className="inline-flex items-center gap-2 rounded-full border border-[#1E293B] bg-[#0C101B] px-3 py-1 font-mono text-xs text-[#94A3B8] transition-colors hover:border-[#334155] hover:text-[#F8FAFC]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            v{release.version} · Windows x64
          </Link>
        </div>
      </div>
    </footer>
  );
}
