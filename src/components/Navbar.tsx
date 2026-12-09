"use client";

import React, { useState, useEffect } from "react";
import { useLanguage, switchLanguage, LANGUAGE_PATHS } from "@/context/LanguageContext";
import { Menu, X } from "lucide-react";


export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  // O nome no menu só aparece depois que o nome grande do hero sai da tela (evita repetição)
  const [showName, setShowName] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    const observer = new IntersectionObserver(([entry]) => setShowName(!entry.isIntersecting), {
      rootMargin: "-80px 0px 0px 0px",
    });
    const heroTitle = document.querySelector("#hero h1");
    if (heroTitle) observer.observe(heroTitle);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  // Fecha o menu do celular com Esc
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const links = [
    { href: "#reels", label: t("nav.reels") },
    { href: "#works", label: t("nav.works") },
    { href: "#about", label: t("nav.about") },
    { href: "#contact", label: t("nav.contact") },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex flex-col items-center p-4 sm:p-5 transition-all duration-300">
      <nav
        className={`w-full max-w-6xl mx-auto flex items-center justify-between px-5 sm:px-6 py-3 rounded-full transition-all duration-300 ${
          scrolled
            ? "bg-[#0a0a0a]/90 backdrop-blur-md border border-neutral-800 shadow-2xl"
            : "bg-neutral-950/40 backdrop-blur-sm border border-neutral-900/60"
        }`}
      >
        {/* Nome / logo: aparece ao rolar a página */}
        <a
          href="#hero"
          aria-hidden={!showName}
          tabIndex={showName ? undefined : -1}
          className={`flex items-center gap-3 group transition-all duration-300 ${
            showName ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-1 pointer-events-none"
          }`}
        >
          <span className="font-mono text-sm tracking-[0.2em] text-white uppercase font-bold">
            WESLEY JUNIOR
          </span>
        </a>

        {/* Links */}
        <div className="hidden md:flex items-center gap-7 text-xs font-mono tracking-widest text-neutral-400">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-white transition-colors">
              {l.label}
            </a>
          ))}
        </div>

        {/* Flags & CTA */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Language Flag Switcher (US & BR) */}
          <div className="flex items-center gap-1.5 p-1 rounded-full bg-neutral-900/90 border border-neutral-800">
            {/* US Flag */}
            <a
              href={LANGUAGE_PATHS.en}
              hrefLang={"en"}
              onClick={(e) => {
                e.preventDefault();
                if (lang !== "en") switchLanguage("en");
              }}
              title="English (US)"
              aria-label="Switch to English"
              aria-current={lang === "en" ? "true" : undefined}
              className={`flex items-center justify-center w-7 h-7 rounded-full transition-all ${
                lang === "en"
                  ? "bg-neutral-700/80 shadow-md ring-1 ring-white/40 opacity-100 scale-105"
                  : "opacity-45 hover:opacity-80"
              }`}
            >
              <svg className="w-4 h-4 rounded-full overflow-hidden" viewBox="0 0 640 480">
                <g fillRule="evenodd">
                  <path fill="#bd3d44" d="M0 0h640v480H0z"/>
                  <path stroke="#fff" strokeWidth="37" d="M0 55.4h640M0 129.2h640M0 203.1h640M0 277h640M0 350.8h640M0 424.6h640"/>
                  <path fill="#192f5d" d="M0 0h256v258.5H0z"/>
                  <circle cx="128" cy="129" r="60" fill="#fff" opacity="0.3"/>
                </g>
              </svg>
            </a>

            {/* Brazil Flag */}
            <a
              href={LANGUAGE_PATHS.pt}
              hrefLang={"pt-BR"}
              onClick={(e) => {
                e.preventDefault();
                if (lang !== "pt") switchLanguage("pt");
              }}
              title="Português (Brasil)"
              aria-label="Mudar para Português"
              aria-current={lang === "pt" ? "true" : undefined}
              className={`flex items-center justify-center w-7 h-7 rounded-full transition-all ${
                lang === "pt"
                  ? "bg-neutral-700/80 shadow-md ring-1 ring-white/40 opacity-100 scale-105"
                  : "opacity-45 hover:opacity-80"
              }`}
            >
              <svg className="w-4 h-4 rounded-full overflow-hidden" viewBox="0 0 640 480">
                <g fillRule="evenodd" strokeWidth="1pt">
                  <path fill="#009c3b" d="M0 0h640v480H0z"/>
                  <path fill="#ffdf00" d="M320 40l280 200-280 200L40 240z"/>
                  <circle cx="320" cy="240" r="110" fill="#002776"/>
                  <path fill="#fff" d="M220 220a115 115 0 0 0 195 40 125 125 0 0 1-195-40z"/>
                </g>
              </svg>
            </a>
          </div>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center text-xs font-mono font-medium tracking-widest text-black bg-white hover:bg-neutral-200 px-4 py-2 rounded-full transition-all"
          >
            {t("nav.getInTouch")}
          </a>

          {/* Botão do menu (celular) */}
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={t("nav.menu")}
            className="md:hidden flex items-center justify-center w-9 h-9 rounded-full bg-neutral-900/90 border border-neutral-800 text-white cursor-pointer"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Menu do celular */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden w-full max-w-6xl mt-2 p-2 rounded-3xl bg-[#0a0a0a]/95 backdrop-blur-md border border-neutral-800 shadow-2xl"
        >
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="block px-5 py-3.5 rounded-2xl font-mono text-sm tracking-widest text-neutral-200 hover:bg-neutral-900"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="p-2">
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="block text-center px-5 py-3 rounded-full bg-white text-black font-mono text-xs font-bold tracking-widest"
              >
                {t("nav.getInTouch")}
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
