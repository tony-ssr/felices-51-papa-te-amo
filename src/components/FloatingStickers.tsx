import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import { STICKERS, type StickerItem } from "../data/stickers";

interface RoamingBuddy {
  id: string;
  sticker: StickerItem;
  startPct: number;
  endPct: number;
  topPx?: number;
  bottomPx?: number;
  durationSec: number;
  sizeClass: string;
  desktopOnly?: boolean;
}

const BUDDIES: RoamingBuddy[] = [
  {
    id: "roam-mascotas",
    sticker: STICKERS.mascotasFamilia,
    startPct: 58,
    endPct: 76,
    bottomPx: 84,
    durationSec: 19,
    sizeClass: "h-16 w-20 sm:h-20 sm:w-24",
  },
  {
    id: "roam-colibri",
    sticker: STICKERS.ramaCafeColibri,
    startPct: 6,
    endPct: 22,
    topPx: 96,
    durationSec: 16,
    sizeClass: "h-16 w-16 sm:h-20 sm:w-20",
    desktopOnly: true,
  },
  {
    id: "roam-rafa",
    sticker: STICKERS.rafaBlanco,
    startPct: 36,
    endPct: 52,
    bottomPx: 14,
    durationSec: 17,
    sizeClass: "h-14 w-14 sm:h-16 sm:w-16",
    desktopOnly: true,
  },
  {
    id: "roam-aurora",
    sticker: STICKERS.auroraGatita,
    startPct: 78,
    endPct: 90,
    topPx: 102,
    durationSec: 15,
    sizeClass: "h-14 w-14 sm:h-16 sm:w-16",
    desktopOnly: true,
  },
];

function RoamingCompanion({ buddy }: { buddy: RoamingBuddy }) {
  const [winWidth, setWinWidth] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth : 1280
  );
  const [phrase, setPhrase] = useState<string | null>(null);
  const [flipped, setFlipped] = useState(buddy.endPct < buddy.startPct);

  useEffect(() => {
    const onResize = () => setWinWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setFlipped((f) => !f);
    }, (buddy.durationSec * 1000) / 2);
    return () => window.clearInterval(id);
  }, [buddy.durationSec]);

  const startX = (buddy.startPct / 100) * Math.max(320, winWidth - 96);
  const endX = (buddy.endPct / 100) * Math.max(320, winWidth - 96);

  const onTap = (e: React.MouseEvent<HTMLButtonElement>) => {
    const list = buddy.sticker.phrases;
    const picked = list[Math.floor(Math.random() * list.length)];
    setPhrase(picked);
    const rect = e.currentTarget.getBoundingClientRect();
    confetti({
      particleCount: 12,
      spread: 45,
      scalar: 0.65,
      colors: ["#F4C95D", "#4CA973", "#F28FA4"],
      origin: {
        x: (rect.left + rect.width / 2) / window.innerWidth,
        y: (rect.top + rect.height / 2) / window.innerHeight,
      },
    });
    window.setTimeout(() => {
      setPhrase((cur) => (cur === picked ? null : cur));
    }, 3400);
  };

  return (
    <motion.div
      initial={{ x: startX }}
      animate={{ x: [startX, endX, startX] }}
      transition={{ duration: buddy.durationSec, repeat: Infinity, ease: "easeInOut" }}
      style={{
        position: "fixed",
        left: 0,
        ...(buddy.bottomPx !== undefined ? { bottom: buddy.bottomPx } : {}),
        ...(buddy.topPx !== undefined ? { top: buddy.topPx } : {}),
      }}
      className={`${buddy.desktopOnly ? "hidden lg:block" : "block"} pointer-events-auto z-30`}
    >
      <div className="relative flex flex-col items-center">
        <AnimatePresence>
          {phrase && (
            <motion.div
              initial={{ opacity: 0, y: 6, scale: 0.88 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.88 }}
              className="pointer-events-none absolute bottom-full right-0 mb-2 w-max max-w-[215px] rounded-2xl border-2 border-[#6B4423] bg-[#FFFDF5] px-3 py-1.5 text-center shadow-[0_4px_0_#6B4423]"
            >
              <p className="text-[10px] font-bold uppercase text-[#2E7D52]">
                {buddy.sticker.name}
              </p>
              <p className="text-xs font-bold text-[#4A2C16]">{phrase}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          onClick={onTap}
          animate={{ y: [0, -7, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          whileHover={{ scale: 1.12 }}
          whileTap={{ scale: 0.88 }}
          aria-label={`Saludar a ${buddy.sticker.name}`}
          className="cursor-pointer focus:outline-none"
        >
          <img
            src={buddy.sticker.src}
            alt={buddy.sticker.name}
            style={{ transform: flipped ? "scaleX(-1)" : "scaleX(1)" }}
            className={`sticker-shadow object-contain transition-transform duration-300 ${buddy.sizeClass}`}
          />
        </motion.button>
      </div>
    </motion.div>
  );
}

export function FloatingStickers({ visible }: { visible: boolean }) {
  if (!visible) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-30" aria-label="Stickers interactivos flotantes">
      {BUDDIES.map((b) => (
        <RoamingCompanion key={b.id} buddy={b} />
      ))}
    </div>
  );
}
