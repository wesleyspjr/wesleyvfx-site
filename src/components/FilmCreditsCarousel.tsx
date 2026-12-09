"use client";

import React from "react";
import { useMarquee } from "@/lib/useMarquee";
import { useLanguage } from "@/context/LanguageContext";
import { PROFILE } from "@/data/portfolio";
import { ArrowUpRight } from "lucide-react";

export function FilmCreditsCarousel() {
  const { lang, t } = useLanguage();
  const isPt = lang === "pt";

  const { trackRef, handlers } = useMarquee<HTMLDivElement>(45);

  const realCredits = [
    {
      title: "Lear Rex",
      subtitle: "Al Pacino · Jessica Chastain",
      role: isPt ? "Artista de Efeitos Visuais" : "Visual Effects Artist",
      year: "2025/2026",
      poster: "/imdb-posters/Lear Rex.jpg",
    },
    {
      title: "King Ivory: Vício das Ruas",
      subtitle: "Festival de Veneza 2024 · Ben Foster",
      role: isPt ? "Artista de Efeitos Visuais" : "Visual Effects Artist",
      year: "2024",
      poster: "/imdb-posters/King ivory.jpg",
    },
    {
      title: "MrBeast: Beast Games / Productions",
      subtitle: "Prime Video / Global YouTube",
      role: isPt ? "Artista de Efeitos Visuais" : "Visual Effects Artist",
      year: "2025/2026",
      poster: "/imdb-posters/MrBeast.jpg",
    },
    {
      title: "Passinho: O Ritmo do Sonho",
      subtitle: "Disney+ Original Series",
      role: isPt ? "Efeitos Visuais & Motion" : "Visual Effects & Motion",
      year: "2025",
      poster: "/imdb-posters/Passinho.jpg",
    },
    {
      title: "Gracias Padre",
      subtitle: "Feature Film",
      role: isPt ? "Artista de Efeitos Visuais" : "Visual Effects Artist",
      year: "2024/2025",
      poster: "/imdb-posters/Gracias Padre.jpg",
    },
    {
      title: "O Shaolin do Sertão 2",
      subtitle: "Direção: Halder Gomes",
      role: isPt ? "Efeitos Visuais" : "Visual Effects",
      year: "2026",
      poster: "/imdb-posters/Shaolin.jpg",
    },
    {
      title: "O Último Rodeio",
      subtitle: "Produção Nacional",
      role: isPt ? "Efeitos Visuais" : "Visual Effects",
      year: "2025",
      poster: "/imdb-posters/The last rodeo.jpg",
    },
  ];

  // 4x duplication for continuous seamless wrap-around at any width
  const marqueeItems = [...realCredits, ...realCredits, ...realCredits, ...realCredits];


  return (
    <section className="py-24 border-b border-neutral-900 bg-neutral-950/60 overflow-hidden relative select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white uppercase">
          {t("credits.title")}
        </h2>
        <a
          href={PROFILE.imdb[lang]}
          target="_blank"
          rel="noopener noreferrer"
          className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-full border border-neutral-700 bg-neutral-900/80 text-neutral-200 hover:text-black hover:bg-[#f5c518] hover:border-[#f5c518] font-mono text-[11px] uppercase tracking-widest transition-colors"
        >
          {t("credits.imdbLink")}
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Viewport with side fade overlays */}
      <div
        className="relative w-full overflow-hidden cursor-grab"
        {...handlers}
      >
        {/* Left Fade Gradient */}
        <div className="absolute top-0 left-0 w-10 sm:w-20 lg:w-40 h-full bg-gradient-to-r from-[#04040a] to-transparent z-10 pointer-events-none" />

        {/* Right Fade Gradient */}
        <div className="absolute top-0 right-0 w-10 sm:w-20 lg:w-40 h-full bg-gradient-to-l from-[#04040a] to-transparent z-10 pointer-events-none" />

        {/* Continuous GPU-translated Track */}
        <div
          ref={trackRef}
          className="flex items-center gap-7 py-3 w-max select-none will-change-transform"
        >
          {marqueeItems.map((item, idx) => (
            <div
              key={idx}
              aria-hidden={idx >= realCredits.length ? true : undefined}
              className="relative w-56 sm:w-64 aspect-[2/3] rounded-2xl overflow-hidden bg-neutral-950 border border-neutral-800 flex-shrink-0 shadow-xl pointer-events-none select-none"
            >
              {/* Blurred Ambient Fill behind */}
              <div
                className="absolute inset-0 bg-cover bg-center filter blur-md opacity-30 scale-110 pointer-events-none"
                style={{ backgroundImage: `url('${item.poster}')` }}
              />

              {/* Poster Image */}
              <img
                src={item.poster}
                alt={item.title}
                loading="lazy"
                draggable={false}
                className="relative z-0 w-full h-full object-contain filter brightness-95 pointer-events-none"
              />

              {/* Bottom Info Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent flex flex-col justify-end p-5 z-10 pointer-events-none">
                <h3 className="text-sm sm:text-base font-bold text-white tracking-tight leading-snug mb-0.5">
                  {item.title}
                </h3>
                <p className="text-[11px] font-sans text-neutral-300 mb-1 line-clamp-1">
                  {item.subtitle}
                </p>
                <p className="text-[10px] font-mono text-neutral-400">
                  {item.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
