import { useEffect } from "react";
import { motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Calendar, Users, Tag } from "lucide-react";
import type { PhotoItem } from "../data/photos";

interface PhotoLightboxModalProps {
  photo: PhotoItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function PhotoLightboxModal({
  photo,
  onClose,
  onPrev,
  onNext,
}: PhotoLightboxModalProps) {
  useEffect(() => {
    if (!photo) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [photo, onClose, onPrev, onNext]);

  if (!photo) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#2A180B]/80 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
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
          aria-label="Cerrar foto"
          className="kawaii-btn absolute right-3 top-3 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#FFE07D] text-[#4A2C16]"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Imagen completa */}
        <div className="relative flex min-h-[260px] flex-1 items-center justify-center overflow-hidden bg-[#24160C] p-2 sm:p-4">
          <img
            src={photo.src}
            alt={photo.title}
            className="max-h-[58vh] w-auto max-w-full rounded-2xl object-contain shadow-lg"
          />

          <button
            type="button"
            onClick={onPrev}
            aria-label="Foto anterior"
            className="kawaii-btn absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#FFFDF5]/95 text-[#4A2C16]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={onNext}
            aria-label="Siguiente foto"
            className="kawaii-btn absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#FFFDF5]/95 text-[#4A2C16]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Detalles del recuerdo */}
        <div className="overflow-y-auto border-t-2 border-[#6B4423] bg-[#FFFDF5] p-4 sm:p-6">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <span className="inline-flex items-center gap-1 rounded-full border border-[#6B4423]/40 bg-[#FFE07D] px-3 py-0.5 text-[#4A2C16]">
              <Tag className="h-3 w-3" />
              {photo.category}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#2E7D52]/40 bg-[#EBF8F0] px-3 py-0.5 text-[#2E7D52]">
              <Calendar className="h-3 w-3" />
              {photo.dateLabel}
            </span>
          </div>

          <h3 className="mt-2 font-display text-xl font-bold text-[#4A2C16] sm:text-2xl">
            {photo.title}
          </h3>

          <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-bold text-[#8B572A]">
            <Users className="h-3.5 w-3.5 shrink-0" />
            <span>{photo.people}</span>
          </p>

          <p className="mt-2 text-sm font-semibold leading-relaxed text-[#5C3A21]">
            {photo.caption}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
