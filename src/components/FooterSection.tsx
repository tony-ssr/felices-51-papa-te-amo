import { Heart, RotateCcw } from "lucide-react";
import { InteractiveSticker } from "./InteractiveSticker";
import { STICKERS } from "../data/stickers";

interface FooterSectionProps {
  onReplayWelcome: () => void;
}

export function FooterSection({ onReplayWelcome }: FooterSectionProps) {
  return (
    <footer className="relative z-10 border-t-[3px] border-[#6B4423] bg-gradient-to-b from-[#FFF7E6] to-[#FFE8A3] px-4 pb-24 pt-12 text-center sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
          <InteractiveSticker sticker={STICKERS.papaSombrero} imgClassName="h-20 w-16" bubbleAlign="left" />
          <InteractiveSticker sticker={STICKERS.papaSaraAbrazo} imgClassName="h-20 w-20" bubbleAlign="center" />
          <InteractiveSticker sticker={STICKERS.papaHijoGrado} imgClassName="h-20 w-20" bubbleAlign="center" />
          <InteractiveSticker sticker={STICKERS.familiaFinca} imgClassName="h-20 w-20" bubbleAlign="center" />
          <InteractiveSticker sticker={STICKERS.auroraGatita} imgClassName="h-18 w-18" bubbleAlign="center" />
          <InteractiveSticker sticker={STICKERS.globos51} imgClassName="h-20 w-20" bubbleAlign="right" />
        </div>

        <p className="mt-8 inline-flex items-center gap-2 font-display text-2xl font-bold text-[#4A2C16] sm:text-3xl">
          <span>¡Felices 51 años, papá hermoso!</span>
          <Heart className="h-6 w-6 fill-[#D9534F] text-[#D9534F]" />
        </p>

        <p className="mx-auto mt-2 max-w-xl text-sm font-semibold text-[#5C3A21]">
          Hecho con el alma por tu hijo Antony Stiven, junto a mi mamá Maricel, la Sara,
          mi abuelita Evelia, el Rafa, la Luna, el Blue y la Aurora.
        </p>

        <div className="mt-6">
          <button
            type="button"
            onClick={onReplayWelcome}
            className="kawaii-btn inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#FFFDF5] px-5 py-2.5 font-display text-xs font-bold text-[#4A2C16] sm:text-sm"
          >
            <RotateCcw className="h-4 w-4 text-[#2E7D52]" />
            Volver a ver la portada de bienvenida
          </button>
        </div>

        <p className="mt-6 text-xs font-bold text-[#8B572A]">
          Juanambú, Buesaco y Chachagüí, Nariño · 11 de diciembre de 1975 al 11 de diciembre de 2026
        </p>
      </div>
    </footer>
  );
}
