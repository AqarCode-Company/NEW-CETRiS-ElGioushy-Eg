"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  Menu,
  X,
  Star,
  MessageCircle,
  Globe2,
  Moon,
  Sun,
  Music,
  Pin,
} from "lucide-react";
import { useDemo } from "./DemoProvider";
import { translate, translateHome } from "@/features/i18n";
import { getVerifiedWhatsAppUrl, getWhatsAppChatUrl } from "@/lib/whatsapp";
import { STORE_PATHS, StoreLink } from "./StoreLink";
import { WhatsAppChat } from "./WhatsAppChat";
import { Tooltip } from "@/components/ui/Tooltip";
import { FacebookIcon, InstagramIcon, TwitterIcon } from "@/components/ui/BrandIcons";

export function StoreShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { locale, setLocale, data, theme, toggleTheme } = useDemo();
  const c = translate(locale);
  const h = translateHome(locale);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);
  const topRef = useRef<HTMLSpanElement>(null);
  const [atTop, setAtTop] = useState(true);
  const isAdmin = pathname.startsWith("/admin");
  useEffect(() => {
    if (!topRef.current) return;
    const observer = new IntersectionObserver(([entry]) => setAtTop(entry?.isIntersecting ?? true));
    observer.observe(topRef.current);
    return () => observer.disconnect();
  }, [isAdmin]);
  // Only the home page has a photo under the header.
  const overPhoto = pathname === "/" && atTop && !open;
  const whatsappUrl =
    getVerifiedWhatsAppUrl(
      data.settings.whatsappNumber,
      data.settings.whatsappNumberNeedsVerification,
    ) || getWhatsAppChatUrl(data.settings.whatsappNumber || "+201016264326");

  if (isAdmin) return <div dir="ltr" lang="en">{children}</div>;

  return (
    <div
      className="store-shell relative min-h-screen flex flex-col"
      dir={locale === "ar" ? "rtl" : "ltr"}
      lang={locale}
    >
      <span ref={topRef} className="absolute top-0 h-6 w-px pointer-events-none" aria-hidden="true" />
      <header
        className={`site-header sticky top-0 z-40 ${overPhoto ? "over-photo" : ""}`}
        data-floating={!atTop || open}
      >
        <div className="header-bar">
          <div className="flex items-center gap-3">
            <StoreLink href="/" className="wordmark flex items-center gap-3 group" aria-label="NEW CETRiS home">
              <span className="wordmark-mark rounded-2xl flex items-center justify-center font-bold text-xl shadow-xs transition-transform duration-200 group-hover:scale-105">
                C
              </span>
              <span className="leading-tight">
                NEW <b className="text-primary font-extrabold tracking-wider">CETRiS</b>
                <small className="block text-xs tracking-widest text-muted mt-0.5">EL-GIOUSHY</small>
              </span>
            </StoreLink>
          </div>

          {/* Desktop Navigation */}
          <nav id="main-nav" className={open ? "main-nav is-open" : "main-nav"}>
            {c.nav.map((label, i) => {
              const href = STORE_PATHS[i] ?? "/";
              const isActive = pathname === href;
              return (
                <StoreLink
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className="nav-link text-base xl:text-sm font-semibold whitespace-nowrap transition-colors duration-200 py-2.5 xl:py-1.5 px-3 xl:px-2.5 rounded-xl"
                >
                  {label}
                </StoreLink>
              );
            })}
          </nav>

          {/* Header Action Buttons */}
          <div className="header-actions flex items-center gap-2 sm:gap-3">
            <Tooltip side="bottom" content={theme === "dark" ? c.lightMode : c.darkMode}>
              <button
              className="theme-toggle rounded-2xl p-2.5 grid place-items-center transition-colors duration-200"
              type="button"
              aria-label={theme === "dark" ? c.lightMode : c.darkMode}
              onClick={(event) => {
                const bounds = event.currentTarget.getBoundingClientRect();
                toggleTheme({ x: bounds.left + bounds.width / 2, y: bounds.top + bounds.height / 2 });
              }}
            >
              <span key={theme} className="theme-icon block" aria-hidden="true">
                {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
              </span>
              </button>
            </Tooltip>

            <Tooltip side="bottom" content={c.language}>
            <button
              className="language-button flex items-center gap-1.5 min-h-10 text-sm font-semibold px-3 py-2 rounded-2xl border border-border bg-surface-soft hover:bg-surface hover:border-primary transition-colors duration-200"
              onClick={() => setLocale(locale === "ar" ? "en" : "ar")}
              aria-label={c.language}
            >
              <Globe2 size={16} />
              <span className="hidden sm:inline">{c.language}</span>
            </button>
            </Tooltip>

            <a
              className="button button-primary header-cta hidden sm:inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-bold whitespace-nowrap transition-colors duration-200"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={15} />
              {c.contactCta}
            </a>

            <button
              type="button"
              className="icon-button mobile-menu grid place-items-center size-10 rounded-2xl xl:hidden text-ink hover:bg-surface-soft"
              aria-label={open ? c.navClose : c.navToggle}
              aria-expanded={open}
              aria-controls="main-nav"
              onClick={() => setOpen(!open)}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Page Content */}
      <main className="flex-1 w-full">{children}</main>

      {/* Modernized Site Footer */}
      <footer className="site-footer bg-surface-dark text-white mt-auto transition-colors duration-200">
        <div className="wrap pt-16 pb-24 sm:pb-12">
          <div className="footer-top grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-10">
            {/* Column 1: Brand Info */}
            <div className="md:col-span-5 space-y-4">
              <StoreLink href="/" className="wordmark footer-mark flex items-center gap-3" aria-label="NEW CETRiS home">
                <span className="wordmark-mark rounded-2xl flex items-center justify-center font-bold text-xl text-primary bg-surface-tint border border-accent/30 shadow-xs">
                  C
                </span>
                <span>
                  NEW <b className="text-accent font-extrabold tracking-wider">CETRiS</b>
                  <small className="block text-xs tracking-widest text-slate-300 mt-0.5">EL-GIOUSHY</small>
                </span>
              </StoreLink>
              <p className="text-sm text-slate-300 leading-relaxed max-w-sm">{c.brandBy}</p>
              <p className="text-sm text-accent">{h.madeInEgypt}</p>
              <p className="text-sm text-slate-300 leading-relaxed max-w-sm">{data.settings.address[locale] || c.address}</p>
            </div>

            {/* Column 2: Quick Links */}
            <div className="md:col-span-3 space-y-3">
              <span className="text-sm font-bold text-accent block">
                {c.quickLinks}
              </span>
              <div className="footer-links flex flex-col items-start gap-1">
                <StoreLink href="/product" className="py-1.5 text-sm text-slate-300 hover:text-accent transition-colors duration-200">
                  {c.nav[1]}
                </StoreLink>
                <StoreLink href="/uses" className="py-1.5 text-sm text-slate-300 hover:text-accent transition-colors duration-200">
                  {c.nav[2]}
                </StoreLink>
                <StoreLink href="/how-to-use" className="py-1.5 text-sm text-slate-300 hover:text-accent transition-colors duration-200">
                  {c.nav[3]}
                </StoreLink>
                <StoreLink href="/offers" className="py-1.5 text-sm text-slate-300 hover:text-accent transition-colors duration-200">
                  {c.nav[4]}
                </StoreLink>
                <StoreLink href="/faq" className="py-1.5 text-sm text-slate-300 hover:text-accent transition-colors duration-200">
                  {c.nav[5]}
                </StoreLink>
                <StoreLink href="/contact" className="py-1.5 text-sm text-slate-300 hover:text-accent transition-colors duration-200">
                  {c.nav[6]}
                </StoreLink>
              </div>
            </div>

            {/* Column 3: Social & Connect Badges */}
            <div className="md:col-span-4 space-y-3.5">
              <span className="text-sm font-bold text-accent block">
                {c.connect}
              </span>
              <p className="text-sm text-slate-300">
                {c.connectCopy}
              </p>
              <div className="footer-social flex items-center gap-2.5 flex-wrap pt-1">
                {/* Facebook Badge */}
                {data.settings.facebook && (
                  <Tooltip content={c.facebook}>
                  <a
                    href={data.settings.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="w-11 h-11 rounded-2xl flex items-center justify-center bg-white/10 hover:bg-[#1877F2]/25 text-white hover:text-sky-300 transition-all duration-200"
                  >
                    <FacebookIcon size={18} />
                  </a>
                </Tooltip>
                )}

                {/* WhatsApp Badge */}
                <Tooltip content={"WhatsApp"}>
                  <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-11 h-11 rounded-2xl flex items-center justify-center bg-[#25D366]/20 hover:bg-[#25D366]/35 text-[#8ed7ae] transition-all duration-200"
                >
                  <MessageCircle size={18} />
                </a>
                </Tooltip>

                {/* Google Reviews Badge */}
                {data.settings.googleReviewUrl && (
                  <Tooltip content={c.review}>
                  <a
                    href={data.settings.googleReviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Google Reviews"
                    className="w-11 h-11 rounded-2xl flex items-center justify-center bg-amber-400/15 hover:bg-amber-400/30 text-amber-300 transition-all duration-200"
                  >
                    <Star size={18} />
                  </a>
                </Tooltip>
                )}

                {/* TikTok Badge if available */}
                {data.settings.tiktok && (
                  <Tooltip content={"TikTok"}>
                  <a
                    href={data.settings.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="TikTok"
                    className="w-11 h-11 rounded-2xl flex items-center justify-center bg-white/10 hover:bg-white/20 text-white transition-all duration-200"
                  >
                    <Music size={18} />
                  </a>
                </Tooltip>
                )}

                {/* X Badge if available */}
                {data.settings.x && (
                  <Tooltip content={"X (Twitter)"}>
                  <a
                    href={data.settings.x}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="X (Twitter)"
                    className="w-11 h-11 rounded-2xl flex items-center justify-center bg-white/10 hover:bg-white/20 text-white transition-all duration-200"
                  >
                    <TwitterIcon size={18} />
                  </a>
                </Tooltip>
                )}

                {/* Pinterest Badge if available */}
                {data.settings.pinterest && (
                  <Tooltip content={"Pinterest"}>
                  <a
                    href={data.settings.pinterest}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Pinterest"
                    className="w-11 h-11 rounded-2xl flex items-center justify-center bg-[#E60023]/20 hover:bg-[#E60023]/35 text-rose-300 transition-all duration-200"
                  >
                    <Pin size={18} />
                  </a>
                </Tooltip>
                )}

                {/* Instagram Badge ONLY IF NON-EMPTY (preserving user rule: "hide unknown Instagram") */}
                {data.settings.instagram && (
                  <Tooltip content={"Instagram"}>
                  <a
                    href={data.settings.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="w-11 h-11 rounded-2xl flex items-center justify-center bg-pink-500/20 hover:bg-pink-500/35 text-pink-300 transition-all duration-200"
                  >
                    <InstagramIcon size={18} />
                  </a>
                </Tooltip>
                )}
              </div>
            </div>
          </div>

          {/* Footer Bottom Bar */}
          <div className="footer-bottom pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-300">
            <span>© {new Date().getFullYear()} NEW CETRiS · {c.address}</span>
            <span>{c.footerNote}</span>
            <StoreLink
              href="/admin"
              className="text-accent hover:underline px-2.5 py-1 rounded-lg bg-white/5"
            >
              Admin demo
            </StoreLink>
          </div>
        </div>
      </footer>

      {/* Interactive WhatsApp Floating Chat Widget */}
      <WhatsAppChat number={data.settings.whatsappNumber || "+201016264326"} locale={locale} />
    </div>
  );
}
