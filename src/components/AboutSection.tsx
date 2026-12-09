"use client";

import React from "react";
import { PROFILE, STUDIOS, TOOLS } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { ArrowRight } from "lucide-react";

export function AboutSection() {
  const { t } = useLanguage();

  const stats = [
    { value: "7+", label: t("about.statMotion") },
    { value: "3+", label: t("about.statNuke") },
    { value: "150+", label: t("about.statShots") },
  ];

  return (
    <section id="about" className="py-28 max-w-6xl mx-auto px-4 sm:px-6 relative">
      <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-16 items-start">
        {/* Texto */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-neutral-400" />
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-neutral-400">
              {t("about.tag")}
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white uppercase mb-8">
            {t("about.title")}
          </h2>

          {PROFILE.photo && (
            <img
              src={PROFILE.photo}
              alt={t("about.photoAlt")}
              loading="lazy"
              className="w-40 h-40 sm:w-48 sm:h-48 rounded-2xl object-cover border border-neutral-800 mb-8"
            />
          )}

          <div className="space-y-5 text-neutral-300 text-base sm:text-lg leading-relaxed max-w-xl">
            <p className="text-white text-xl sm:text-2xl font-heading font-semibold leading-snug">
              {t("about.p1")}
            </p>
            <p>{t("about.p2")}</p>
            <p>{t("about.p3")}</p>
            <p className="text-white">{t("about.p4")}</p>
          </div>

          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white text-black font-mono text-xs font-bold tracking-widest hover:bg-neutral-200 transition-colors"
          >
            {t("about.cta")}
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Números e ferramentas */}
        <div className="space-y-10 lg:pt-16">
          <dl className="grid grid-cols-3 gap-3 sm:gap-4">
            {stats.map((s) => (
              <div key={s.label} className="p-4 sm:p-5 rounded-2xl bg-neutral-950/80 border border-neutral-800">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block font-heading text-3xl sm:text-4xl font-bold text-white">{s.value}</span>
                  <span className="block mt-1 text-[11px] sm:text-xs text-neutral-400 leading-snug">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>

          <div>
            <h3 className="text-[11px] font-mono uppercase tracking-[0.3em] text-neutral-400 mb-4">
              {t("about.tools")}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {TOOLS.map((tool) => (
                <li
                  key={tool}
                  className="px-3 py-1.5 rounded-lg border border-neutral-800 font-mono text-xs uppercase tracking-wider text-neutral-300"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Estúdios e produtoras */}
      <div className="mt-20">
        <h3 className="text-[11px] font-mono uppercase tracking-[0.3em] text-neutral-400 mb-6 text-center">
          {t("about.studios")}
        </h3>
        <ul className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {STUDIOS.map((s) => (
            <li
              key={s.name}
              title={s.name}
              className="group h-28 flex items-center justify-center px-4 rounded-2xl bg-white/[0.02] border border-neutral-800 hover:border-neutral-600 hover:bg-white/[0.05] transition-colors"
            >
              <img
                src={s.logo}
                alt={s.name}
                loading="lazy"
                style={{ width: s.width }}
                className="max-w-[85%] h-auto object-contain opacity-80 group-hover:opacity-100 transition-opacity"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
