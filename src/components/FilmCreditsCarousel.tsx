"use client";

import React, { useRef, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";

export function FilmCreditsCarousel() {
  const { lang } = useLanguage();
  const isPt = lang === "pt";

  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const startOffsetRef = useRef(0);
  const singleWidthRef = useRef(0);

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

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    singleWidthRef.current = el.scrollWidth / 4;

    let animId: number;
    let lastTime = performance.now();
    const speed = 45; // Pixels per second

    const loop = (currentTime: number) => {
      const delta = (currentTime - lastTime) / 1000;
      lastTime = currentTime;

      if (!isDraggingRef.current) {
        offsetRef.current -= speed * delta;

        const loopWidth = singleWidthRef.current || (el.scrollWidth / 4);
        if (loopWidth > 0) {
          if (offsetRef.current <= -loopWidth) {
            offsetRef.current += loopWidth;
          } else if (offsetRef.current > 0) {
            offsetRef.current -= loopWidth;
          }
        }

        el.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, []);

  // Mouse Drag Handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    isDraggingRef.current = true;
    startXRef.current = e.pageX;
    startOffsetRef.current = offsetRef.current;
    if (trackRef.current) {
      trackRef.current.style.cursor = "grabbing";
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current || !trackRef.current) return;
    e.preventDefault();
    const deltaX = e.pageX - startXRef.current;
    let newOffset = startOffsetRef.current + deltaX;

    const loopWidth = singleWidthRef.current || (trackRef.current.scrollWidth / 4);
    if (loopWidth > 0) {
      while (newOffset <= -loopWidth) newOffset += loopWidth;
      while (newOffset > 0) newOffset -= loopWidth;
    }

    offsetRef.current = newOffset;
    trackRef.current.style.transform = `translate3d(${newOffset}px, 0, 0)`;
  };

  const handleMouseUpOrLeave = () => {
    isDraggingRef.current = false;
    if (trackRef.current) {
      trackRef.current.style.cursor = "grab";
    }
  };

  // Touch Handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    isDraggingRef.current = true;
    startXRef.current = e.touches[0].pageX;
    startOffsetRef.current = offsetRef.current;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDraggingRef.current || !trackRef.current) return;
    const deltaX = e.touches[0].pageX - startXRef.current;
    let newOffset = startOffsetRef.current + deltaX;

    const loopWidth = singleWidthRef.current || (trackRef.current.scrollWidth / 4);
    if (loopWidth > 0) {
      while (newOffset <= -loopWidth) newOffset += loopWidth;
      while (newOffset > 0) newOffset -= loopWidth;
    }

    offsetRef.current = newOffset;
    trackRef.current.style.transform = `translate3d(${newOffset}px, 0, 0)`;
  };

  const handleTouchEnd = () => {
    isDraggingRef.current = false;
  };

  return (
    <section className="py-24 border-b border-neutral-900 bg-neutral-950/60 overflow-hidden relative select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-10">
        <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white uppercase">
          IMDb
        </h2>
      </div>

      {/* Viewport with side fade overlays */}
      <div
        className="relative w-full overflow-hidden cursor-grab"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Left Fade Gradient */}
        <div className="absolute top-0 left-0 w-36 sm:w-64 lg:w-[400px] xl:w-[440px] h-full bg-gradient-to-r from-[#04040a] via-[#04040a]/90 via-50% to-transparent z-10 pointer-events-none" />

        {/* Right Fade Gradient */}
        <div className="absolute top-0 right-0 w-36 sm:w-64 lg:w-[400px] xl:w-[440px] h-full bg-gradient-to-l from-[#04040a] via-[#04040a]/90 via-50% to-transparent z-10 pointer-events-none" />

        {/* Continuous GPU-translated Track */}
        <div
          ref={trackRef}
          className="flex items-center gap-7 py-3 w-max select-none will-change-transform"
        >
          {marqueeItems.map((item, idx) => (
            <div
              key={idx}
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
