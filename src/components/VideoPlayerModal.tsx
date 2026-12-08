import { useEffect } from "react";
import { motion } from "framer-motion";
import { X, Calendar, Users } from "lucide-react";
import type { VideoItem } from "../data/videos";

interface VideoPlayerModalProps {
  video: VideoItem | null;
  onClose: () => void;
}

export function VideoPlayerModal({ video, onClose }: VideoPlayerModalProps) {
  useEffect(() => {
    if (!video) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [video, onClose]);

  if (!video) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#2A180B]/82 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.94 }}
        onClick={(e) => e.stopPropagation()}
        className="kawaii-card relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-[2rem] bg-[#FFFDF5]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar video"
          className="kawaii-btn absolute right-3 top-3 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#FFE07D] text-[#4A2C16]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center justify-center bg-black">
          <video
            key={video.src}
            src={video.src}
            poster={video.poster}
            controls
            autoPlay
            playsInline
            className="max-h-[60vh] w-full object-contain"
          />
        </div>

        <div className="overflow-y-auto border-t-2 border-[#6B4423] bg-[#FFFDF5] p-4 sm:p-6">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <span className="inline-flex items-center gap-1 rounded-full border border-[#2E7D52]/40 bg-[#EBF8F0] px-3 py-0.5 text-[#2E7D52]">
              <Calendar className="h-3 w-3" />
              {video.era} · {video.durationLabel}
            </span>
          </div>

          <h3 className="mt-2 font-display text-xl font-bold text-[#4A2C16] sm:text-2xl">
            {video.title}
          </h3>

          <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-bold text-[#8B572A]">
            <Users className="h-3.5 w-3.5 shrink-0" />
            <span>{video.people}</span>
          </p>

          <p className="mt-2 text-sm font-semibold leading-relaxed text-[#5C3A21]">
            {video.description}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
