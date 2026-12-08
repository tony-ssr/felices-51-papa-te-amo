import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Sparkles, Music, Heart, Coffee } from "lucide-react";
import { AnimatedScenicBackground } from "./AnimatedScenicBackground";
import { InteractiveSticker } from "./InteractiveSticker";
import { STICKERS } from "../data/stickers";

interface WelcomeScreenProps {
  onEnterMain: () => void;
}

export function WelcomeScreen({ onEnterMain }: WelcomeScreenProps) {
  const handleEnter = () => {
    confetti({
      particleCount: 95,
      spread: 85,
      origin: { y: 0.6 },
      colors: ["#F4C95D", "#4CA973", "#D9534F", "#FFE07D", "#F28FA4"],
    });
    onEnterMain();
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10 sm:px-6">
      <AnimatedScenicBackground
        imageSrc="/fondos/bg-juanambu-amanecer.webp"
        alt="Amanecer sobre las montañas de Juanambú y Buesaco, Nariño"
        atmosphere="sunrise-rays"
        scrimClassName="bg-gradient-to-b from-[#FFFDF5]/68 via-[#FFF7E6]/62 to-[#FFFDF5]/80"
      />

      {/* Stickers interactivos en las esquinas */}
      <div className="pointer-events-auto absolute left-4 top-6 hidden lg:block">
        <InteractiveSticker
          sticker={STICKERS.solMontanas}
          imgClassName="h-24 w-24"
          bubbleAlign="left"
          bubblePosition="bottom"
          labelHint="Tócame"
        />
      </div>
      <div className="pointer-events-auto absolute right-6 top-8 hidden lg:block">
        <InteractiveSticker
          sticker={STICKERS.torta51}
          imgClassName="h-24 w-24"
          bubbleAlign="right"
          bubblePosition="bottom"
          labelHint="Tócame"
        />
      </div>
      <div className="pointer-events-auto absolute bottom-6 left-8 hidden lg:block">
        <InteractiveSticker
          sticker={STICKERS.mascotasFamilia}
          imgClassName="h-24 w-28"
          bubbleAlign="left"
          bubblePosition="top"
          labelHint="Tu manada"
        />
      </div>
      <div className="pointer-events-auto absolute bottom-6 right-8 hidden lg:block">
        <InteractiveSticker
          sticker={STICKERS.papaHijoAbrazo}
          imgClassName="h-28 w-24"
          bubbleAlign="right"
          bubblePosition="top"
          labelHint="De tu hijo"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="kawaii-card relative z-10 w-full max-w-3xl rounded-[2.2rem] bg-[#FFFDF5]/94 p-6 text-center backdrop-blur-md sm:p-10"
      >
        <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border-2 border-[#6B4423] bg-[#FFE07D] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#4A2C16] shadow-sm">
          <Sparkles className="h-3.5 w-3.5 text-[#D9534F]" />
          <span>11 de diciembre de 1975 · 11 de diciembre de 2026</span>
          <Coffee className="h-3.5 w-3.5 text-[#6B4423]" />
        </div>

        <div className="relative mx-auto mt-6 flex w-fit items-center justify-center">
          <div className="relative h-40 w-40 overflow-hidden rounded-full border-[4px] border-[#6B4423] bg-[#FFF5CC] shadow-[0_6px_0_#6B4423] sm:h-48 sm:w-48">
            <img
              src="/fotos/01-cumpleanos-50-papa/cumpleanos-50-papa-sonrisa-globos.webp"
              alt="Antony Nativel Salcedo Chávez sonriendo"
              className="h-full w-full object-cover"
              style={{ objectPosition: "55% 24%" }}
            />
          </div>
          <span className="absolute -bottom-2 -right-2 flex h-12 w-12 items-center justify-center rounded-full border-[2.5px] border-[#6B4423] bg-[#FFE07D] font-display text-lg font-bold text-[#4A2C16] shadow-[0_3px_0_#6B4423]">
            51
          </span>
        </div>

        <h1 className="mt-6 font-display text-3xl font-bold leading-tight text-[#4A2C16] sm:text-5xl">
          ¡Feliz cumpleaños al mejor hombre del mundo, papá!
        </h1>

        <p className="mt-2 font-hand text-2xl font-bold text-[#2E7D52] sm:text-3xl">
          Para ti, Antony Nativel Salcedo Chávez: mi viejo lindo, mi amigo y mi héroe
        </p>

        <p className="mx-auto mt-4 max-w-2xl text-sm font-semibold leading-relaxed text-[#5C3A21] sm:text-base">
          Hoy cumples 51 años y quise armarte este detallito con todo mi corazón para que
          sientas lo mucho que te amo y te admiro. Tú que siempre te la guerreas por
          nosotros y nos das lo mejor con esa humildad tan bonita tuya, te mereces esto y
          mil cosas más, pa.
        </p>

        {/* Stickers en móvil */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3 lg:hidden">
          <InteractiveSticker sticker={STICKERS.solMontanas} imgClassName="h-14 w-14" bubbleAlign="left" />
          <InteractiveSticker sticker={STICKERS.torta51} imgClassName="h-14 w-14" bubbleAlign="center" />
          <InteractiveSticker sticker={STICKERS.mascotasFamilia} imgClassName="h-14 w-16" bubbleAlign="center" />
          <InteractiveSticker sticker={STICKERS.papaHijoAbrazo} imgClassName="h-14 w-14" bubbleAlign="right" />
        </div>

        <div className="mt-7 flex flex-col items-center gap-3">
          <motion.button
            type="button"
            onClick={handleEnter}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            className="kawaii-btn inline-flex cursor-pointer items-center gap-3 rounded-full bg-gradient-to-r from-[#FFE07D] via-[#F4C95D] to-[#FFE07D] px-7 py-3.5 font-display text-base font-bold text-[#4A2C16] sm:px-9 sm:py-4 sm:text-lg"
          >
            <Heart className="h-5 w-5 fill-[#D9534F] text-[#6B4423]" />
            <span>¡Abre tu regalo de 51 años, pa!</span>
            <Music className="h-5 w-5 text-[#2E7D52]" />
          </motion.button>
          <p className="text-xs font-bold text-[#8B572A]">
            Cuando lo abras arranca tu música dedicada · Toca cualquier muñequito o pin para ver qué te dice
          </p>
        </div>
      </motion.div>
    </section>
  );
}
