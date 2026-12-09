"use client";

import React from "react";
import { useMarquee } from "@/lib/useMarquee";
import { useLanguage } from "@/context/LanguageContext";

export function BrandStrip() {
  const { t } = useLanguage();

  const { trackRef, handlers } = useMarquee<HTMLDivElement>(40);

  // Client Logos (Processed clean transparent logos)
  const clientLogos = [
    { name: "Netflix", file: "/client-logos/web/netflix.webp" },
    { name: "Rock in Rio", file: "/client-logos/web/rock-in-rio.webp" },
    { name: "Loud", file: "/client-logos/web/loud.webp" },
    { name: "Santander", file: "/client-logos/web/santander.webp" },
    { name: "WWE / Topps", file: "/client-logos/web/wwe.webp" },
    { name: "Audible", file: "/client-logos/web/audible.webp" },
    { name: "Coca-Cola", file: "/client-logos/web/coca.webp" },
    { name: "Disney", file: "/client-logos/web/disney.webp" },
    { name: "MrBeast", file: "/client-logos/web/mrbeast.webp" },
    { name: "Nescau", file: "/client-logos/web/nescau.webp" },
    { name: "Hyundai", file: "/client-logos/web/hyundai.webp" },
    { name: "Globo", file: "/client-logos/web/globo.webp" },
    { name: "BIC", file: "/client-logos/web/bic.webp" },
    { name: "Dell", file: "/client-logos/web/dell.webp" },
    { name: "Reserva", file: "/client-logos/web/reserva.webp" },
    { name: "CIF", file: "/client-logos/web/cif.webp" },
    { name: "Away", file: "/client-logos/web/away.webp" },
  ];

  // 4x duplication guarantees plenty of buffer for seamless wrap-around at any screen size
  const marqueeLogos = [...clientLogos, ...clientLogos, ...clientLogos, ...clientLogos];


  return (
    <section className="w-full py-20 border-y border-neutral-900 bg-neutral-950/40 overflow-hidden relative select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-8 text-center">
        <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-neutral-400">
          {t("brands.title")}
        </span>
      </div>

      {/* Viewport with CSS side fade overlays */}
      <div
        className="relative w-full overflow-hidden cursor-grab"
        {...handlers}
      >
        {/* Left Fade Gradient */}
        <div className="absolute top-0 left-0 w-10 sm:w-20 lg:w-40 h-full bg-gradient-to-r from-[#04040a] to-transparent z-10 pointer-events-none" />

        {/* Right Fade Gradient */}
        <div className="absolute top-0 right-0 w-10 sm:w-20 lg:w-40 h-full bg-gradient-to-l from-[#04040a] to-transparent z-10 pointer-events-none" />

        {/* Faixa contínua (arrastável) */}
        <div
          ref={trackRef}
          className="flex items-center gap-6 py-3 w-max select-none will-change-transform"
        >
          {marqueeLogos.map((item, idx) => (
            <div
              key={idx}
              aria-hidden={idx >= clientLogos.length ? true : undefined}
              className="group flex flex-col items-center justify-center gap-2 flex-shrink-0"
            >
              {/* Logo em cinza claro; colorido ao passar o mouse */}
              <div className="w-28 h-28 sm:w-32 sm:h-32 aspect-square rounded-2xl bg-white/[0.03] border border-neutral-800 group-hover:border-neutral-600 group-hover:bg-white/[0.06] flex items-center justify-center p-4 shadow-lg transition-colors duration-300">
                <img
                  src={item.file}
                  alt={item.name}
                  loading="lazy"
                  draggable={false}
                  className="max-h-16 max-w-[95px] w-auto h-auto object-contain opacity-90 [filter:grayscale(1)_contrast(0.45)_brightness(1.7)] group-hover:opacity-100 group-hover:[filter:none] transition-[filter,opacity] duration-300 select-none"
                />
              </div>

              <span className="text-[10px] font-mono tracking-widest uppercase text-neutral-400 group-hover:text-neutral-200 whitespace-nowrap font-medium transition-colors">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
