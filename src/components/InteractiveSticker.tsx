import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import type { StickerItem } from "../data/stickers";

interface InteractiveStickerProps {
  sticker: StickerItem;
  className?: string;
  imgClassName?: string;
  bubbleAlign?: "left" | "center" | "right";
  bubblePosition?: "top" | "bottom";
  float?: boolean;
  labelHint?: string;
}

export function InteractiveSticker({
  sticker,
  className = "",
  imgClassName = "h-24 w-24 sm:h-28 sm:w-28",
  bubbleAlign = "center",
  bubblePosition = "top",
  float = true,
  labelHint,
}: InteractiveStickerProps) {
  const [speech, setSpeech] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);
  const phraseIdxRef = useRef(0);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleTap = (e: React.MouseEvent<HTMLButtonElement>) => {
    const nextPhrase = sticker.phrases[phraseIdxRef.current % sticker.phrases.length];
    phraseIdxRef.current += 1;
    setSpeech(nextPhrase);

    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;
    confetti({
      particleCount: 14,
      spread: 52,
      startVelocity: 18,
      scalar: 0.7,
      colors: ["#F4C95D", "#4CA973", "#F28FA4", "#FFF5CC"],
      origin: { x: Math.min(0.95, Math.max(0.05, x)), y: Math.min(0.95, Math.max(0.05, y)) },
    });

    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setSpeech((cur) => (cur === nextPhrase ? null : cur));
    }, 3600);
  };

  const alignClass =
    bubbleAlign === "left"
      ? "left-0"
      : bubbleAlign === "right"
        ? "right-0"
        : "left-1/2 -translate-x-1/2";

  const posClass =
    bubblePosition === "bottom" ? "top-full mt-2" : "bottom-full mb-2";

  return (
    <div className={`relative inline-flex flex-col items-center ${className}`}>
      <AnimatePresence>
        {speech && (
          <motion.div
            initial={{ opacity: 0, y: bubblePosition === "top" ? 8 : -8, scale: 0.88 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.88 }}
            transition={{ duration: 0.2 }}
            className={`pointer-events-none absolute z-40 w-max max-w-[230px] rounded-2xl border-2 border-[#6B4423] bg-[#FFFDF5] px-3.5 py-2 text-center shadow-[0_4px_0_#6B4423] ${alignClass} ${posClass}`}
          >
            <p className="font-display text-[11px] font-bold uppercase tracking-wider text-[#2E7D52]">
              {sticker.role}
            </p>
            <p className="mt-0.5 text-xs font-bold leading-snug text-[#4A2C16]">
              {speech}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={handleTap}
        whileHover={{ scale: 1.09, rotate: [-1.5, 2, 0] }}
        whileTap={{ scale: 0.88 }}
        aria-label={`Tocar sticker de ${sticker.name}`}
        title={`Toca para escuchar a ${sticker.name}`}
        className={`group relative cursor-pointer select-none focus:outline-none ${
          float ? "animate-float-gentle" : ""
        }`}
      >
        <img
          src={sticker.src}
          alt={sticker.name}
          loading="lazy"
          className={`sticker-shadow object-contain transition-transform ${imgClassName}`}
        />
        {labelHint && (
          <span className="mt-1 inline-block rounded-full border border-[#6B4423]/40 bg-[#FFFDF5]/90 px-2.5 py-0.5 text-[10px] font-bold text-[#6B4423] opacity-90 transition group-hover:bg-[#FFE07D]">
            {labelHint}
          </span>
        )}
      </motion.button>
    </div>
  );
}
