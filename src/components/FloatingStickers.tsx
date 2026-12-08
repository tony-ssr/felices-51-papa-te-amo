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
  mobileTopPx?: number;
  bottomPx?: number;
  mobileBottomPx?: number;
  durationSec: number;
  sizeClass: string;
}

const BUDDIES: RoamingBuddy[] = [
  {
    id: "roam-mascotas",
    sticker: STICKERS.mascotasFamilia,
    startPct: 60,
    endPct: 92,
    bottomPx: 84,
    mobileBottomPx: 76,
    durationSec: 19,
    sizeClass: "h-12 w-16 sm:h-20 sm:w-24",
  },
  {
    id: "roam-colibri",
    sticker: STICKERS.ramaCafeColibri,
    startPct: 3,
    endPct: 24,
    topPx: 96,
    mobileTopPx: 66,
    durationSec: 16,
    sizeClass: "h-12 w-12 sm:h-20 sm:w-20",
  },
  {
    id: "roam-rafa",
    sticker: STICKERS.rafaBlanco,
    startPct: 28,
    endPct: 58,
    bottomPx: 14,
    mobileBottomPx: 16,
    durationSec: 17,
    sizeClass: "h-11 w-11 sm:h-16 sm:w-16",
  },
  {
    id: "roam-aurora",
    sticker: STICKERS.auroraGatita,
    startPct: 74,
    endPct: 96,
    topPx: 102,
    mobileTopPx: 70,
    durationSec: 15,
    sizeClass: "h-11 w-11 sm:h-16 sm:w-16",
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

  const isMobile = winWidth < 640;
  const estWidth = isMobile ? 56 : 92;
  const safeSpan = Math.max(40, winWidth - estWidth - 12);
  const startX = 6 + (buddy.startPct / 100) * safeSpan;
  const endX = 6 + (buddy.endPct / 100) * safeSpan;
  const resolvedTop =
    buddy.topPx !== undefined
      ? isMobile && buddy.mobileTopPx !== undefined
        ? buddy.mobileTopPx
        : buddy.topPx
      : undefined;
  const resolvedBottom =
    buddy.bottomPx !== undefined
      ? isMobile && buddy.mobileBottomPx !== undefined
        ? buddy.mobileBottomPx
        : buddy.bottomPx
      : undefined;

  const isTopBuddy = resolvedTop !== undefined;
  const horizontalBubblePos =
    buddy.startPct < 30
      ? "left-0"
      : buddy.startPct > 60
        ? "right-0"
        : "left-1/2 -translate-x-1/2";
  const verticalBubblePos = isTopBuddy ? "top-full mt-2" : "bottom-full mb-2";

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
        ...(resolvedBottom !== undefined ? { bottom: resolvedBottom } : {}),
        ...(resolvedTop !== undefined ? { top: resolvedTop } : {}),
      }}
      className="pointer-events-auto z-30 block"
    >
      <div className="relative flex flex-col items-center">
        <AnimatePresence>
          {phrase && (
            <motion.div
              initial={{ opacity: 0, y: isTopBuddy ? -6 : 6, scale: 0.88 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.88 }}
              className={`pointer-events-none absolute ${verticalBubblePos} ${horizontalBubblePos} w-max max-w-[190px] rounded-2xl border-2 border-[#6B4423] bg-[#FFFDF5] px-3 py-1.5 text-center shadow-[0_4px_0_#6B4423] sm:max-w-[215px]`}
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
