import { AlertTriangle, Database, Globe, KeyRound, Lock, Server, ShieldCheck } from "lucide-react";
import { SpotlightCard } from "@/components/SpotlightCard";
import { useI18n } from "@/lib/i18n";

export function SecuritySection() {
  const { t } = useI18n();

  const items = [
    {
      icon: Globe,
      title: t("Google OAuth 2.0 chuẩn ứng dụng Desktop", "Native Desktop Google OAuth 2.0"),
      desc: t(
        "Mở trình duyệt hệ thống với PKCE (S256), tham số state chống CSRF và loopback redirect 127.0.0.1. 8SYSTEM không bao giờ thu thập mật khẩu Google của bạn; phạm vi quyền chỉ gồm openid, email, profile.",
        "Opens your system browser using PKCE (S256), anti-CSRF state and a 127.0.0.1 loopback redirect. 8SYSTEM never sees your Google password; scopes are strictly openid, email, profile."
      ),
    },
    {
      icon: Server,
      title: t("Trao đổi mã & xác minh phía máy chủ", "Server-Side Token Exchange"),
      desc: t(
        "Mã ủy quyền được máy chủ đổi lấy id_token, xác minh aud khớp Client ID và email đã xác thực. Bí mật OAuth chỉ lưu trên máy chủ, không đóng gói vào file EXE; không lưu token trên máy người dùng.",
        "The server exchanges the code for an id_token, verifying aud matches the Client ID and email_verified is true. OAuth secrets stay server-side, never inside the EXE; no tokens are persisted on disk."
      ),
    },
    {
      icon: KeyRound,
      title: t("Mật khẩu băm PBKDF2-HMAC-SHA256", "PBKDF2-HMAC-SHA256 Hashing"),
      desc: t(
        "210.000 vòng lặp kết hợp salt ngẫu nhiên 16 byte cho từng tài khoản và so sánh hằng-thời-gian. Đổi mật khẩu lập tức thu hồi và đăng xuất mọi kết nối khác của tài khoản đó.",
        "210,000 iterations with a unique 16-byte random salt per account and constant-time comparison. Password changes immediately revoke all other active sessions."
      ),
    },
    {
      icon: Lock,
      title: t("Phân quyền chặt phía máy chủ", "Server-Enforced Authorization"),
      desc: t(
        "Mọi phiên kết nối đều gắn với tài khoản đã xác thực; máy chủ kiểm tra quyền trên từng lệnh (người bán chỉ sửa phiên mình tạo khi chưa có lượt đấu, chỉ admin được khóa tài khoản).",
        "Every command is authorized on the server (sellers only edit their own unbid lots; only admins can lock accounts or cancel sessions)."
      ),
    },
  ];

  return (
    <section id="security" className="relative py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/3 h-[420px] w-[420px] rounded-full bg-[#7C3AED]/15 blur-[120px]"
      />
      <div className="relative mx-auto max-w-[1200px] px-5">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#22D3EE]">
            {t("Bảo mật & Xác thực", "Security & Authentication")}
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#F8FAFC] sm:text-5xl">
            {t(
              "Bảo mật thực tế từ mã nguồn. Minh bạch mọi giới hạn.",
              "Verified in source code. Transparent by design."
            )}
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: 4 verified mechanisms */}
          <div className="space-y-4 lg:col-span-7">
            {items.map((item, idx) => {
              const Icon = item.icon;
              return (
                <SpotlightCard key={idx} glowColor="rgba(37, 99, 235, 0.14)">
                  <div className="flex gap-4 p-5 sm:p-6">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#1E293B] bg-[#060913] text-[#22D3EE]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#94A3B8]">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>

          {/* Right: Visual OAuth Architecture Diagram + Transparency Note */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <SpotlightCard animatedBorder glowColor="rgba(124, 58, 237, 0.16)" className="p-6">
              <div className="flex items-center justify-between border-b border-[#1E293B] pb-4">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F8FAFC]">
                  {t("Luồng xác thực Google OAuth 2.0", "Google OAuth 2.0 Flow")}
                </span>
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
              </div>

              <div className="mt-5 space-y-3 font-mono text-xs">
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-[#2563EB]/45 bg-[#2563EB]/10 p-3.5 text-center">
                    <div className="font-semibold text-[#F8FAFC]">8SYSTEM Client</div>
                    <div className="mt-1 text-[11px] text-[#94A3B8]">JavaFX · PKCE S256</div>
                  </div>
                  <div className="rounded-xl border border-[#1E293B] bg-[#060913] p-3.5 text-center">
                    <div className="font-semibold text-[#F8FAFC]">
                      {t("Trình duyệt", "System Browser")}
                    </div>
                    <div className="mt-1 text-[11px] text-[#94A3B8]">accounts.google.com</div>
                  </div>
                </div>

                <div className="flex flex-col items-center py-1 text-[11px] text-[#22D3EE]">
                  <span className="h-4 w-px bg-gradient-to-b from-[#2563EB] to-[#22D3EE]" />
                  <span>auth_code + code_verifier</span>
                </div>

                <div className="rounded-xl border border-[#7C3AED]/45 bg-[#7C3AED]/10 p-4 text-center">
                  <div className="font-semibold text-[#F8FAFC]">
                    {t("Máy chủ 8SYSTEM", "8SYSTEM Server")}
                  </div>
                  <div className="mt-1 text-[11px] text-[#C4B5FD]">
                    {t(
                      "Giữ bí mật OAuth · Kiểm tra aud & phân quyền",
                      "Holds OAuth secret · Verifies aud & roles"
                    )}
                  </div>
                </div>

                <div className="flex flex-col items-center py-1 text-[11px] text-[#A78BFA]">
                  <span className="h-4 w-px bg-gradient-to-b from-[#7C3AED] to-[#22D3EE]" />
                  <span>{t("Đổi mã · Ghi tài khoản", "Exchange · Persist")}</span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-[#1E293B] bg-[#060913] p-3 text-center">
                    <div className="font-semibold text-[#F8FAFC]">Google OAuth</div>
                    <div className="mt-0.5 text-[10px] text-[#64748B]">oauth2.googleapis.com</div>
                  </div>
                  <div className="rounded-xl border border-[#1E293B] bg-[#060913] p-3 text-center">
                    <div className="inline-flex items-center gap-1 font-semibold text-[#F8FAFC]">
                      <Database className="h-3.5 w-3.5 text-[#22D3EE]" /> SQLite
                    </div>
                    <div className="mt-0.5 text-[10px] text-[#64748B]">
                      {t("Tài khoản · Ví · Phiên", "Users · Wallet · Lots")}
                    </div>
                  </div>
                </div>
              </div>
            </SpotlightCard>

            {/* Honest transparency notice */}
            <div className="flex gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/[0.06] p-5 text-xs leading-relaxed text-[#CBD5E1]">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <div>
                <strong className="text-[#F8FAFC]">
                  {t("Thông tin minh bạch:", "Transparency note:")}
                </strong>{" "}
                {t(
                  "Kết nối TCP giữa client và server ở phiên bản hiện tại chưa bật TLS. Chỉ kết nối tới máy chủ tin cậy và không dùng lại mật khẩu quan trọng; đăng nhập Google không truyền mật khẩu qua kết nối này. Ví và thanh toán sử dụng tiền mô phỏng (không liên quan tiền thật).",
                  "The TCP link between client and server in the current release does not yet use TLS. Only connect to trusted servers and avoid reusing sensitive passwords; Google Sign-In never transmits passwords over TCP. All wallet transactions use simulated virtual currency."
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
