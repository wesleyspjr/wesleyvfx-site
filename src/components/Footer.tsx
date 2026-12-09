"use client";

import React, { useState, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { PROFILE } from "@/data/portfolio";
import { Terminal, ArrowUpRight, ArrowUp } from "lucide-react";

export function Footer() {
  const [timeSP, setTimeSP] = useState<string>("");
  const [timeUTC, setTimeUTC] = useState<string>("");
  const [currentYear, setCurrentYear] = useState<number>(2026);
  const { lang, t } = useLanguage();

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentYear(now.getFullYear());
      setTimeSP(now.toLocaleTimeString("en-US", { timeZone: "America/Sao_Paulo", hour12: false }));
      setTimeUTC(now.toLocaleTimeString("en-GB", { timeZone: "UTC", hour12: false }));
    };
    const first = window.setTimeout(updateTime, 0);
    const interval = window.setInterval(updateTime, 1000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(interval);
    };
  }, []);

  const email = lang === "pt" ? PROFILE.contacts.br.email : PROFILE.contacts.intl.email;
  const links = [...PROFILE.contacts.socials, { name: "IMDb", url: PROFILE.imdb[lang] }];

  const linkClass =
    "inline-flex items-center gap-1.5 text-neutral-300 hover:text-white transition-colors";

  return (
    <footer className="w-full border-t border-neutral-900 bg-neutral-950 pt-16 pb-12 text-neutral-400">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-[1.4fr_1fr_1fr] gap-10 pb-10 border-b border-neutral-900">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-mono text-sm uppercase tracking-[0.2em] text-white font-bold">
                {PROFILE.name}
              </span>
            </div>
            <p className="text-xs font-mono text-neutral-400 tracking-wider">{t("footer.role")}</p>
          </div>

          <div>
            <h2 className="text-[11px] font-mono uppercase tracking-[0.3em] text-neutral-400 mb-4">
              {t("footer.contact")}
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href={`mailto:${email}`} className={linkClass}>
                  {email}
                </a>
              </li>
              {lang === "pt" && (
                <li>
                  <a href={PROFILE.contacts.br.whatsappUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    WhatsApp <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
              )}
              <li>
                <a href={PROFILE.contacts.resumePdf[lang]} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {t("footer.resume")} <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-[11px] font-mono uppercase tracking-[0.3em] text-neutral-400 mb-4">
              {t("footer.links")}
            </h2>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-2.5 text-sm">
              {links.map((l) => (
                <li key={l.name}>
                  <a href={l.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {l.name} <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Horários e direitos */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[11px] font-mono text-neutral-400">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5" />
              SP (UTC-3): <span className="text-neutral-200">{timeSP || "--:--:--"}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              UTC: <span className="text-neutral-200">{timeUTC || "--:--:--"}</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span>
              © {currentYear} {PROFILE.name}. {t("footer.rights")}
            </span>
            <a
              href="#hero"
              aria-label={t("footer.backToTop")}
              title={t("footer.backToTop")}
              className="flex items-center justify-center w-8 h-8 rounded-full border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-600 transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
