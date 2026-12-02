"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X, ExternalLink } from "lucide-react";

interface ReelModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoUrl?: string;
  youtubeId?: string;
  vimeoId?: string;
  title: string;
  showControlsDeck?: boolean;
}

export function ReelModal({ isOpen, onClose, youtubeId, vimeoId, videoUrl, title }: ReelModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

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

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !mounted) return null;

  return createPortal(
    <div
      onClick={onClose}
      className="fixed inset-0 z-[99999] flex items-center justify-center p-3 sm:p-6 md:p-10 bg-black/95 backdrop-blur-2xl animate-in fade-in duration-200 cursor-pointer"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-6xl xl:max-w-7xl bg-neutral-950 border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col cursor-default"
      >
        {/* Modal Topbar */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-neutral-800 bg-neutral-900/80">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-widest text-neutral-200 font-bold">
              {title}
            </span>
          </div>
          <div className="flex items-center gap-4">
            {externalUrl && (
              <a
                href={externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-400 hover:text-white transition-colors text-xs font-mono flex items-center gap-1.5"
              >
                <span>OPEN EXTERNAL</span> <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Video Player Container - Clean Native Player Only */}
        <div className="relative w-full aspect-video bg-black flex items-center justify-center overflow-hidden">
          {activePlatform === "youtube" && activeYtId ? (
            <iframe
              src={`https://www.youtube.com/embed/${activeYtId}?autoplay=1&rel=0&modestbranding=1`}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : activePlatform === "vimeo" && activeVimeoId ? (
            <iframe
              src={`https://player.vimeo.com/video/${activeVimeoId}?autoplay=1&title=0&byline=0&portrait=0`}
              className="w-full h-full border-0"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            />
          ) : activePlatform === "facebook" && activeFbUrl ? (
            <div className="w-full h-full relative flex items-center justify-center bg-neutral-950">
              <iframe
                src={activeFbUrl}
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
              className="w-full h-full object-contain"
            />
          ) : null}
        </div>
      </div>
    </div>,
    document.body
  );
}
