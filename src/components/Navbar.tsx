import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { Logo8System } from "@/components/Logo8System";
import { MagneticButton } from "@/components/MagneticButton";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { lang, setLang, t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  const scrollToSection = (id: string) => {
    setOpen(false);
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 120);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const navLinks = [
    { label: t("Trang chủ", "Home"), to: "/", isHome: true },
    { label: t("Tính năng", "Features"), section: "features" },
    { label: t("Giới thiệu", "About"), section: "about" },
    { label: t("Tải xuống", "Download"), to: "/download" },
    { label: t("Hỗ trợ", "Support"), to: "/support" },
  ];

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-[#1E293B]/80 bg-[#03050B]/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between px-5">
        <Link to="/" aria-label="8SYSTEM Home" className="focus-visible:outline-none">
          <Logo8System size={34} showWordmark />
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navLinks.map((item) =>
            item.section ? (
              <button
                key={item.section}
                type="button"
                onClick={() => scrollToSection(item.section!)}
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-[#94A3B8] transition-colors hover:bg-white/[0.04] hover:text-[#F8FAFC]"
              >
                {item.label}
              </button>
            ) : (
              <Link
                key={item.to}
                to={item.to!}
                aria-current={location.pathname === item.to ? "page" : undefined}
                className={cn(
                  "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                  location.pathname === item.to
                    ? "bg-white/[0.06] text-[#F8FAFC]"
                    : "text-[#94A3B8] hover:bg-white/[0.04] hover:text-[#F8FAFC]"
                )}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2.5">
          <div
            role="group"
            aria-label="Language"
            className="inline-flex rounded-lg border border-[#1E293B] bg-[#0C101B] p-0.5"
          >
            <button
              type="button"
              onClick={() => setLang("vi")}
              aria-pressed={lang === "vi"}
              className={cn(
                "rounded-md px-2.5 py-1 text-xs font-semibold tracking-wider transition-colors",
                lang === "vi" ? "bg-[#2563EB] text-white" : "text-[#94A3B8] hover:text-[#F8FAFC]"
              )}
            >
              VI
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={cn(
                "rounded-md px-2.5 py-1 text-xs font-semibold tracking-wider transition-colors",
                lang === "en" ? "bg-[#2563EB] text-white" : "text-[#94A3B8] hover:text-[#F8FAFC]"
              )}
            >
              EN
            </button>
          </div>

          <div className="hidden md:block">
            <MagneticButton size="sm" onClick={() => navigate("/download")}>
              <Download className="h-4 w-4" />
              <span>{t("Tải xuống", "Download")}</span>
            </MagneticButton>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={t("Mở menu", "Toggle menu")}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#1E293B] bg-[#0C101B] text-[#F8FAFC] md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-b border-[#1E293B] bg-[#03050B]/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {navLinks.map((item) =>
                item.section ? (
                  <button
                    key={item.section}
                    type="button"
                    onClick={() => scrollToSection(item.section!)}
                    className="rounded-lg px-3 py-3 text-left text-base font-medium text-[#94A3B8] hover:bg-white/5 hover:text-[#F8FAFC]"
                  >
                    {item.label}
                  </button>
                ) : (
                  <Link
                    key={item.to}
                    to={item.to!}
                    className="rounded-lg px-3 py-3 text-base font-medium text-[#94A3B8] hover:bg-white/5 hover:text-[#F8FAFC]"
                  >
                    {item.label}
                  </Link>
                )
              )}
              <Link
                to="/download"
                className="mt-2 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C3AED] font-medium text-white"
              >
                <Download className="h-4 w-4" />
                {t("Tải cho Windows", "Download for Windows")}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
