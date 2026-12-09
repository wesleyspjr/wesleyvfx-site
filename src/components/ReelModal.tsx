"use client";

import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X, ExternalLink } from "lucide-react";
import { useIsClient } from "@/lib/useIsClient";
import { useLanguage } from "@/context/LanguageContext";

interface ReelModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoUrl?: string;
  youtubeId?: string;
  vimeoId?: string;
  title: string;
}

export function ReelModal({ isOpen, onClose, youtubeId, vimeoId, videoUrl, title }: ReelModalProps) {
  const mounted = useIsClient();
  const { t } = useLanguage();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Determine platform & ID
  let activePlatform: "youtube" | "vimeo" | "facebook" | "direct" | "none" = "none";
  let activeYtId = youtubeId || "";
  let activeVimeoId = vimeoId || "";
  let activeFbUrl = "";
  let activeDirectUrl = "";
  let externalUrl = "";

  const rawTarget = youtubeId || videoUrl || "";

  if (vimeoId || (rawTarget && rawTarget.includes("vimeo.com"))) {
    activePlatform = "vimeo";
    if (vimeoId) {
      activeVimeoId = vimeoId;
    } else {
      const match = rawTarget.match(/vimeo\.com\/(\d+)/);
      activeVimeoId = match ? match[1] : rawTarget;
    }
    externalUrl = `https://vimeo.com/${activeVimeoId}`;
  } else if (rawTarget && (rawTarget.includes("facebook.com") || rawTarget.includes("fb.watch") || /^\d{10,20}$/.test(rawTarget))) {
    activePlatform = "facebook";
    const fbVideoId = rawTarget.match(/(?:videos\/|v=|watch\/\?v=)?(\d{10,20})/)?.[1] || rawTarget;
    activeFbUrl = `https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Fwatch%2F%3Fv%3D${fbVideoId}&show_text=0&autoplay=1`;
    externalUrl = `https://www.facebook.com/watch/?v=${fbVideoId}`;
  } else if (rawTarget && (rawTarget.endsWith(".mp4") || rawTarget.endsWith(".webm"))) {
    activePlatform = "direct";
    activeDirectUrl = rawTarget;
    externalUrl = rawTarget;
  } else if (rawTarget) {
    activePlatform = "youtube";
    const match = rawTarget.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([0-9A-Za-z_-]{11})/);
    activeYtId = match ? match[1] : rawTarget;
    externalUrl = `https://www.youtube.com/watch?v=${activeYtId}`;
  }

  // Esc fecha; Tab fica preso dentro do modal; o foco volta para onde estava ao fechar
  useEffect(() => {
    if (!isOpen) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 0);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button, iframe, video, [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [isOpen, onClose]);

  if (!isOpen || !mounted) return null;

  return createPortal(
    <div
      onClick={onClose}
      className="fixed inset-0 z-[99999] flex items-center justify-center p-3 sm:p-6 md:p-10 bg-black/95 backdrop-blur-2xl animate-in fade-in duration-200 cursor-pointer"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="reel-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-6xl xl:max-w-7xl bg-neutral-950 border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col cursor-default"
      >
        {/* Modal Topbar */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-neutral-800 bg-neutral-900/80">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
            <h2 id="reel-modal-title" className="font-mono text-xs uppercase tracking-widest text-neutral-200 font-bold">
              {title}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            {externalUrl && (
              <a
                href={externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-400 hover:text-white transition-colors text-xs font-mono flex items-center gap-1.5"
              >
                <span>{t("modal.openExternal")}</span> <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors cursor-pointer"
              aria-label={t("modal.close")}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Video Player Container - Clean Native Player Only */}
        <div className="relative w-full aspect-video bg-black flex items-center justify-center overflow-hidden">
          {activePlatform === "youtube" && activeYtId ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${activeYtId}?autoplay=1&rel=0&modestbranding=1`}
              title={title}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : activePlatform === "vimeo" && activeVimeoId ? (
            <iframe
              src={`https://player.vimeo.com/video/${activeVimeoId}?autoplay=1&title=0&byline=0&portrait=0&dnt=1`}
              title={title}
              className="w-full h-full border-0"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            />
          ) : activePlatform === "facebook" && activeFbUrl ? (
            <div className="w-full h-full relative flex items-center justify-center bg-neutral-950">
              <iframe
                src={activeFbUrl}
                title={title}
                className="w-full h-full border-0"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          ) : activePlatform === "direct" && activeDirectUrl ? (
            <video
              src={activeDirectUrl}
              controls
              autoPlay
              playsInline
              className="w-full h-full object-contain"
            />
          ) : null}
        </div>
      </div>
    </div>,
    document.body
  );
}
