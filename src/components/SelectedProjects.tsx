"use client";

import React, { useEffect, useRef, useState } from "react";
import { PROJECTS, type Project } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { Play } from "lucide-react";
import { ReelModal } from "./ReelModal";

/**
 * Vídeo de prévia do card: não baixa nada até aparecer na tela (preload="none"),
 * toca quando está visível e pausa quando sai da tela.
 */
function ProjectVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [src]);

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      loop
      muted
      playsInline
      preload="none"
      aria-label={label}
      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 pointer-events-none"
    />
  );
}

type SelectedVideo = {
  youtubeId?: string;
  vimeoId?: string;
  videoUrl?: string;
  title: string;
};

/** Vídeo completo do projeto; se não houver, a própria prévia em loop. */
function videoFor(project: Project, previewLabel: string): SelectedVideo {
  const vc = project.videoCompleto;
  const title = `${project.client} — ${project.title}`;

  if (vc.tipo !== "none" && vc.urlOuId) {
    return {
      youtubeId: vc.tipo === "youtube" ? vc.urlOuId : undefined,
      vimeoId: vc.tipo === "vimeo" ? vc.urlOuId : undefined,
      videoUrl: vc.tipo !== "youtube" && vc.tipo !== "vimeo" ? vc.urlOuId : undefined,
      title,
    };
  }
  return { videoUrl: project.previewMedia, title: `${title} (${previewLabel})` };
}

export function SelectedProjects() {
  const [selectedVideo, setSelectedVideo] = useState<SelectedVideo | null>(null);
  const { t } = useLanguage();

  return (
    <section id="works" className="py-28 max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 relative z-10">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-neutral-400" />
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-neutral-400">
              {t("works.tag")}
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white uppercase">
            {t("works.title")}
          </h2>
        </div>
      </div>

      {/* Grade 16:9 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 relative z-10">
        {PROJECTS.map((project) => (
          <button
            type="button"
            key={project.id}
            onClick={() => setSelectedVideo(videoFor(project, t("works.preview")))}
            className="group relative block w-full aspect-video overflow-hidden bg-neutral-950 rounded-2xl cursor-pointer shadow-2xl border border-neutral-800 hover:border-neutral-600 focus-visible:outline-2 focus-visible:outline-white transition-all duration-300 text-left"
          >
            {project.previewMedia.endsWith(".mp4") ? (
              <ProjectVideo src={project.previewMedia} poster={project.poster} label={project.title} />
            ) : (
              <img
                src={project.previewMedia}
                alt={project.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            )}

            {/* Legenda fixa para telas touch (celular/tablet), onde não existe hover */}
            <div
              aria-hidden="true"
              className="hidden [@media(hover:none)]:flex absolute inset-x-0 bottom-0 items-end justify-between gap-3 p-4 pt-14 bg-gradient-to-t from-black/90 via-black/65 to-transparent pointer-events-none"
            >
              <div className="min-w-0">
                <span className="block text-[10px] font-mono uppercase tracking-widest text-neutral-300 font-bold">
                  {project.client} · {project.year}
                </span>
                <span className="block text-base font-bold text-white leading-snug truncate">
                  {project.title}
                </span>
                <span className="block text-[11px] text-neutral-300 truncate mt-0.5">{project.role}</span>
              </div>
              <span className="shrink-0 w-9 h-9 rounded-full bg-white text-black flex items-center justify-center">
                <Play className="w-4 h-4 fill-current ml-0.5" />
              </span>
            </div>

            {/* Overlay no hover (desktop) */}
            <div className="absolute inset-0 bg-black/85 backdrop-blur-md opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-all duration-300 flex flex-col justify-center items-center text-center p-6 z-10">
              <span className="text-xs sm:text-sm font-mono uppercase tracking-widest text-neutral-300 font-bold mb-1.5 transform -translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                {project.client}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug mb-2 sm:mb-3 transform -translate-y-2 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                {project.title}
              </h3>
              <p className="text-sm text-neutral-200 mb-3 max-w-sm">{project.role}</p>
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-300 mb-4 sm:mb-5 bg-white/[0.08] border border-white/10 px-3.5 py-1 rounded-full">
                {project.category} · {project.year}
              </span>

              <div className="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center shadow-2xl transform scale-90 group-hover:scale-100 transition-transform duration-300">
                <Play className="w-6 h-6 fill-current ml-0.5" />
              </div>
            </div>
          </button>
        ))}
      </div>

      {selectedVideo && (
        <ReelModal
          isOpen
          onClose={() => setSelectedVideo(null)}
          youtubeId={selectedVideo.youtubeId}
          vimeoId={selectedVideo.vimeoId}
          videoUrl={selectedVideo.videoUrl}
          title={selectedVideo.title}
        />
      )}
    </section>
  );
}
