"use client";

import React, { useState, useEffect } from "react";
import { PROFILE } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { Play, Volume2, FileText, ArrowUpRight } from "lucide-react";
import { ReelModal } from "./ReelModal";

interface HeroMediaOption {
  url: string;
  type: "gif" | "mp4";
  alt: string;
}

const HERO_MEDIA_OPTIONS: HeroMediaOption[] = [
  { url: "/projects/disney-solitaire.gif", type: "gif", alt: "Disney Solitaire" },
  { url: "/projects/coca-cola.gif", type: "gif", alt: "Coca-Cola" },
  { url: "/projects/actionvfx-contest.gif", type: "gif", alt: "ActionVFX Contest" },
  { url: "/projects/mp4/bic.mp4", type: "mp4", alt: "BIC Commercial" },
  { url: "/projects/mp4/mrbeast.mp4", type: "mp4", alt: "MrBeast Production" },
];

export function Hero() {
  const [activeReelKey, setActiveReelKey] = useState<"compositing" | "motion">("compositing");
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState<HeroMediaOption>(HERO_MEDIA_OPTIONS[0]);
  const [bgError, setBgError] = useState(false);
  const [cardError, setCardError] = useState(false);
  const { lang, t } = useLanguage();

  // Client-side random selection on mount to avoid hydration mismatch
  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * HERO_MEDIA_OPTIONS.length);
    setSelectedMedia(HERO_MEDIA_OPTIONS[randomIndex]);
  }, []);

  const activeReel = PROFILE.reels[activeReelKey];
  const resumeUrl = PROFILE.contacts.resumePdf[lang];

  return (
    <section id="hero" className="relative min-h-[96vh] pt-32 pb-24 flex flex-col justify-center items-center px-4 sm:px-6 overflow-hidden isolate">
      {/* Background Media with random selection (.gif or .mp4) and hero-thumb.png fallback */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {bgError ? (
          <img
            src="/hero-thumb.png"
            alt="Wesley VFX Background Fallback"
            className="w-full h-full object-cover filter brightness-[0.35] contrast-110 saturate-90 scale-100"
          />
        ) : selectedMedia.type === "mp4" ? (
          <video
            key={`bg-${selectedMedia.url}`}
            autoPlay
            muted
            loop
            playsInline
            onError={() => setBgError(true)}
            className="w-full h-full object-cover filter brightness-[0.35] contrast-110 saturate-90 scale-100"
          >
            <source src={selectedMedia.url} type="video/mp4" />
          </video>
        ) : (
          <img
            key={`bg-${selectedMedia.url}`}
            src={selectedMedia.url}
            alt={`Wesley VFX Background - ${selectedMedia.alt}`}
            onError={() => setBgError(true)}
            className="w-full h-full object-cover filter brightness-[0.35] contrast-110 saturate-90 scale-100"
          />
        )}
        {/* Soft linear fade on top/bottom to blend seamlessly with navbar and content */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#04040a]/80 via-black/30 to-[#04040a]" />
      </div>

      <div className="w-full max-w-5xl mx-auto flex flex-col items-center text-center relative z-10">
        {/* Big Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white uppercase mb-6 max-w-4xl drop-shadow-lg">
          {t("hero.headline")}
        </h1>
        <p className="max-w-2xl text-base sm:text-lg text-neutral-300 font-normal leading-relaxed mb-12 drop-shadow">
          {t("hero.bio")}
        </p>

        {/* Clean Reel Player Area */}
        <div id="reels" className="w-full max-w-5xl lg:max-w-6xl flex flex-col items-center">
          {/* Reel Tab Switcher (Without emojis, clean text) */}
          <div className="flex items-center p-1 rounded-xl bg-neutral-900/90 border border-neutral-800 backdrop-blur-md mb-6">
            <button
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
            onClick={() => setModalOpen(true)}
            className="group relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-950 cursor-pointer shadow-2xl transition-all duration-300 hover:border-neutral-700"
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
            ) : cardError ? (
              <img
                src="/hero-thumb.png"
                alt={activeReel.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-90 contrast-105"
              />
            ) : selectedMedia.type === "mp4" ? (
              <video
                key={`card-${selectedMedia.url}`}
                autoPlay
                muted
                loop
                playsInline
                onError={() => setCardError(true)}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-90 contrast-105"
              >
                <source src={selectedMedia.url} type="video/mp4" />
              </video>
            ) : (
              <img
                key={`card-${selectedMedia.url}`}
                src={selectedMedia.url}
                alt={activeReel.title}
                onError={() => setCardError(true)}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-90 contrast-105"
              />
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
