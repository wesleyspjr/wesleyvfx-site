"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import { PROFILE } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { Play, Volume2, FileText, ArrowUpRight } from "lucide-react";
import { ReelModal } from "./ReelModal";

interface HeroMediaOption {
  video: string;
  poster: string;
  alt: string;
}

const HERO_MEDIA_OPTIONS: HeroMediaOption[] = [
  { video: "/projects/mp4/disney-solitaire.mp4", poster: "/projects/posters/disney-solitaire.jpg", alt: "Disney Solitaire" },
  { video: "/projects/mp4/coca-cola.mp4", poster: "/projects/posters/coca-cola.jpg", alt: "Coca-Cola" },
  { video: "/projects/mp4/actionvfx-contest.mp4", poster: "/projects/posters/actionvfx-contest.jpg", alt: "ActionVFX Contest" },
  { video: "/projects/mp4/bic.mp4", poster: "/projects/posters/bic.jpg", alt: "BIC Commercial" },
  { video: "/projects/mp4/mrbeast.mp4", poster: "/projects/posters/mrbeast.jpg", alt: "MrBeast Production" },
];

// Vídeo de fundo: sorteado uma vez por carregamento de página, só no navegador.
const clientMediaIndex =
  typeof window === "undefined" ? -1 : Math.floor(Math.random() * HERO_MEDIA_OPTIONS.length);
const subscribe = () => () => {};

export function Hero() {
  const [activeReelKey, setActiveReelKey] = useState<"compositing" | "motion">("compositing");
  const [modalOpen, setModalOpen] = useState(false);
  // O vídeo de fundo só começa depois que a página carregou, para não atrasar a imagem do reel
  const [bgReady, setBgReady] = useState(false);
  const { lang, t } = useLanguage();

  // -1 no servidor/hidratação (nada é baixado); depois, o índice sorteado.
  const mediaIndex = useSyncExternalStore(subscribe, () => clientMediaIndex, () => -1);
  const selectedMedia = mediaIndex >= 0 ? HERO_MEDIA_OPTIONS[mediaIndex] : null;

  useEffect(() => {
    const start = () => setBgReady(true);
    if (document.readyState === "complete") {
      const id = window.setTimeout(start, 0);
      return () => window.clearTimeout(id);
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  const activeReel = PROFILE.reels[activeReelKey];
  const resumeUrl = PROFILE.contacts.resumePdf[lang];

  return (
    <section id="hero" className="relative min-h-[96vh] pt-32 pb-24 flex flex-col justify-center items-center px-4 sm:px-6 overflow-hidden isolate">
      {/* Background: vídeo sorteado a cada carregamento da página */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {selectedMedia && bgReady && (
          <video
            key={`bg-${selectedMedia.video}`}
            src={selectedMedia.video}
            poster={selectedMedia.poster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            className="w-full h-full object-cover filter brightness-[0.35] contrast-110 saturate-90 scale-100"
          />
        )}
        {/* Soft linear fade on top/bottom to blend seamlessly with navbar and content */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#04040a]/80 via-black/30 to-[#04040a]" />
      </div>

      <div className="w-full max-w-5xl mx-auto flex flex-col items-center text-center relative z-10">
        {/* Nome em destaque + cargo + linha de prova */}
        <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight text-white uppercase mb-3 drop-shadow-lg">
          {PROFILE.name}
        </h1>
        <p className="font-heading text-lg sm:text-3xl md:text-4xl font-semibold uppercase tracking-[0.04em] text-neutral-100 mb-8 drop-shadow">
          {t("hero.role")}
        </p>
        <p className="max-w-2xl text-base sm:text-lg text-neutral-300 font-normal leading-relaxed mb-12 drop-shadow">
          {t("hero.bio")}
        </p>

        {/* Clean Reel Player Area */}
        <div id="reels" className="w-full max-w-5xl lg:max-w-6xl flex flex-col items-center">
          {/* Reel Tab Switcher (Without emojis, clean text) */}
          <div className="flex items-center p-1 rounded-xl bg-neutral-900/90 border border-neutral-800 backdrop-blur-md mb-6">
            <button
              type="button"
              aria-pressed={activeReelKey === "compositing"}
              onClick={() => setActiveReelKey("compositing")}
              className={`px-5 sm:px-6 py-2.5 rounded-lg text-xs font-mono tracking-widest transition-all uppercase cursor-pointer ${
                activeReelKey === "compositing"
                  ? "bg-neutral-800 text-white shadow-xl border border-neutral-700 font-semibold"
                  : "text-neutral-400 hover:text-neutral-200"
              }`}
            >
              {t("hero.compositingReelTab")}
            </button>
            <button
              type="button"
              aria-pressed={activeReelKey === "motion"}
              onClick={() => setActiveReelKey("motion")}
              className={`px-5 sm:px-6 py-2.5 rounded-lg text-xs font-mono tracking-widest transition-all uppercase cursor-pointer ${
                activeReelKey === "motion"
                  ? "bg-neutral-800 text-white shadow-xl border border-neutral-700 font-semibold"
                  : "text-neutral-400 hover:text-neutral-200"
              }`}
            >
              {t("hero.motionReelTab")}
            </button>
          </div>

          {/* Reel Display Card */}
          <div
            role="button"
            tabIndex={0}
            aria-label={`${t("hero.clickToPlay")} — ${activeReel.title}`}
            onClick={() => setModalOpen(true)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setModalOpen(true);
              }
            }}
            className="group relative w-full aspect-[16/9] focus-visible:outline-2 focus-visible:outline-white rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-950 cursor-pointer shadow-2xl transition-all duration-300 hover:border-neutral-700"
          >
            {activeReelKey === "motion" ? (
              <img
                src="https://i.vimeocdn.com/video/1876140406-8a566583eb2c60e1c7a84e5b63aaa9168e645b641194414537dcccc83c1e1b85-d_1280x720"
                alt={activeReel.title}
                onError={(e) => {
                  e.currentTarget.src = "/hero-thumb.png";
                }}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-90 contrast-105"
              />
            ) : (
              <picture>
                <source srcSet="/hero-thumb.webp" type="image/webp" />
                <img
                  src="/hero-thumb.png"
                  alt={activeReel.title}
                  width={1241}
                  height={600}
                  fetchPriority="high"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-90 contrast-105"
                />
              </picture>
            )}

            {/* Gradient Mask */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30 pointer-events-none" />

            {/* Center Play Indicator */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md border border-white/30 flex items-center justify-center text-white transition-all duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-black shadow-2xl">
                <Play className="w-8 h-8 fill-current ml-1" />
              </div>
              <span className="mt-4 text-xs font-mono uppercase tracking-[0.25em] text-neutral-300 group-hover:text-white transition-colors bg-black/60 backdrop-blur-sm px-4 py-1.5 rounded-full border border-neutral-800 flex items-center gap-2">
                <Volume2 className="w-3.5 h-3.5 text-neutral-400" />
                {t("hero.clickToPlay")}
              </span>
            </div>
          </div>

          {/* Prominent Social & Resume Actions Bar right below Reel */}
          <div className="mt-8 w-full flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-mono text-xs uppercase tracking-widest font-bold shadow-xl hover:bg-neutral-200 transition-all hover:scale-105"
            >
              <FileText className="w-4 h-4" />
              <span>{t("footer.resume")}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            {PROFILE.contacts.socials.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-neutral-900/90 border border-neutral-800 text-neutral-300 font-mono text-xs uppercase tracking-widest hover:text-white hover:border-neutral-600 hover:bg-neutral-800 transition-all shadow-lg"
              >
                <span>{s.name}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-neutral-500" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Reel Modal */}
      <ReelModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        youtubeId={activeReel.youtubeId}
        vimeoId={activeReel.vimeoId}
        title={activeReel.title}
      />
    </section>
  );
}
