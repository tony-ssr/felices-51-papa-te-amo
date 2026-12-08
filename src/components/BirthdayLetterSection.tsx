import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import { MailOpen, Mail, Heart } from "lucide-react";
import { AnimatedScenicBackground } from "./AnimatedScenicBackground";
import { InteractiveSticker } from "./InteractiveSticker";
import { BIRTHDAY_LETTER } from "../data/letter";
import { STICKERS } from "../data/stickers";

export function BirthdayLetterSection() {
  const [opened, setOpened] = useState(false);

  const openLetter = () => {
    confetti({
      particleCount: 55,
      spread: 70,
      scalar: 0.8,
      origin: { y: 0.65 },
      colors: ["#F4C95D", "#D9534F", "#FFE07D", "#4CA973"],
    });
    setOpened(true);
  };

  const closeLetter = (scrollToTopOfSection = false) => {
    setOpened(false);
    if (scrollToTopOfSection) {
      window.setTimeout(() => {
        document.getElementById("carta")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    }
  };

  return (
    <section
      id="carta"
      className="relative scroll-mt-24 overflow-hidden px-4 py-16 sm:px-6 sm:py-24"
    >
      <AnimatedScenicBackground
        imageSrc="/fondos/bg-atardecer-finca.webp"
        alt="Atardecer dorado en las montañas de Nariño"
        atmosphere="sunset-fireflies"
        scrimClassName="bg-[#FFF7E6]/78"
      />

      <div className="relative z-10 mx-auto max-w-4xl">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#6B4423] bg-[#FAD0D8] px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#4A2C16]">
            <Heart className="h-3.5 w-3.5 fill-[#D9534F] text-[#D9534F]" />
            De Tu Hijo Para Ti
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#4A2C16] sm:text-5xl">
            Esta Carta Es Para Ti, Papá
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm font-semibold text-[#5C3A21]">
            Todo lo que a veces me guardo en el pecho pero que hoy quiero decirte bien
            claro, viejo lindo.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {opened ? (
            <motion.div
              key="letter-open"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4 }}
              className="mt-8"
            >
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={() => closeLetter(false)}
                  className="kawaii-btn inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#FFE07D] px-5 py-2.5 text-xs font-bold text-[#4A2C16] sm:text-sm"
                >
                  <Mail className="h-4 w-4" />
                  Cerrar y guardar en el sobre
                </button>
              </div>

              <article className="kawaii-card bg-paper-letter relative mt-6 rounded-[2.2rem] p-6 sm:p-10 md:p-12">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b-2 border-dashed border-[#C49A6C] pb-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#8B572A]">
                      {BIRTHDAY_LETTER.dateLocation}
                    </p>
                    <h3 className="mt-1 font-hand text-3xl font-bold text-[#4A2C16] sm:text-4xl">
                      {BIRTHDAY_LETTER.salutation}
                    </h3>
                  </div>
                  <InteractiveSticker
                    sticker={STICKERS.hijoAntony}
                    imgClassName="h-20 w-18"
                    bubbleAlign="right"
                    bubblePosition="bottom"
                  />
                </div>

                <div className="space-y-5 text-base font-semibold leading-[1.9] text-[#4A2C16] sm:text-[17px]">
                  {BIRTHDAY_LETTER.paragraphs.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-10 flex flex-col items-start justify-between gap-6 border-t-2 border-dashed border-[#C49A6C] pt-6 sm:flex-row sm:items-end">
                  <div>
                    <p className="font-hand text-2xl font-bold text-[#5C3A21]">
                      {BIRTHDAY_LETTER.signature}
                    </p>
                    <p className="mt-1 font-display text-xl font-bold text-[#2E7D52] sm:text-2xl">
                      {BIRTHDAY_LETTER.author}
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <InteractiveSticker sticker={STICKERS.papaHijoAbrazo} imgClassName="h-20 w-16" bubbleAlign="center" />
                    <InteractiveSticker sticker={STICKERS.abuelaEvelia} imgClassName="h-20 w-20" bubbleAlign="center" />
                    <InteractiveSticker sticker={STICKERS.familiaCelebracion} imgClassName="h-20 w-24" bubbleAlign="right" />
                  </div>
                </div>
              </article>

              <div className="mt-6 flex justify-center">
                <button
                  type="button"
                  onClick={() => closeLetter(true)}
                  className="kawaii-btn inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#FFE07D] px-5 py-2.5 text-xs font-bold text-[#4A2C16] sm:text-sm"
                >
                  <Mail className="h-4 w-4" />
                  Cerrar y guardar en el sobre
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="letter-closed"
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -10 }}
              transition={{ duration: 0.35 }}
              className="mt-8 flex flex-col items-center"
            >
              <div
                role="button"
                tabIndex={0}
                onClick={openLetter}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openLetter();
                  }
                }}
                aria-label="Abrir sobre y leer tu carta de cumpleaños"
                className="group relative mx-auto w-full max-w-xl cursor-pointer overflow-hidden rounded-[2rem] border-[3px] border-[#6B4423] bg-gradient-to-b from-[#FFFBF0] via-[#FFF1CF] to-[#F7DB98] shadow-[0_8px_0_#6B4423,0_18px_36px_rgba(107,68,35,0.22)] transition duration-300 hover:-translate-y-1 focus:outline-none"
              >
                {/* Costura interior del sobre */}
                <div className="pointer-events-none absolute inset-3 rounded-[1.45rem] border-2 border-dashed border-[#C49A6C]/60" />

                {/* Pliegues inferiores y laterales del papel */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-[#F1C974]/35 [clip-path:polygon(0_100%,0_18%,52%_100%)]" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-[#E9BC62]/35 [clip-path:polygon(100%_100%,100%_18%,48%_100%)]" />

                {/* Solapa triangular superior con borde marrón */}
                <div className="pointer-events-none absolute inset-x-0 top-0 drop-shadow-[0_6px_8px_rgba(107,68,35,0.18)]">
                  <div className="relative h-32 w-full bg-[#6B4423] [clip-path:polygon(0_0,100%_0,50%_100%)] sm:h-36">
                    <div className="absolute inset-x-0 top-0 h-[calc(8rem-3px)] w-full bg-gradient-to-b from-[#FFFDF7] via-[#FFEBB8] to-[#F5D37E] [clip-path:polygon(0_0,100%_0,50%_100%)] sm:h-[calc(9rem-3px)]" />
                  </div>
                </div>

                {/* Estampilla vintage en la esquina superior derecha */}
                <div className="pointer-events-none absolute right-4 top-4 z-10 rotate-6 rounded-xl border-2 border-dashed border-[#8B572A] bg-[#FFFDF7] p-1.5 shadow-sm">
                  <img
                    src="/chibis/sticker-taza-cafe-sombrero.webp"
                    alt="Estampilla cafetera de cumpleaños 51"
                    className="h-10 w-10 object-contain sm:h-12 sm:w-12"
                  />
                  <span className="mt-0.5 block text-center font-display text-[10px] font-bold leading-none text-[#6B4423]">
                    51
                  </span>
                </div>

                {/* Sello de lacre rojo y dorado centrado */}
                <div className="relative z-20 mx-auto mt-20 flex h-16 w-16 items-center justify-center rounded-full border-[3px] border-[#6B4423] bg-gradient-to-br from-[#E25B57] via-[#C93E3A] to-[#9E2A27] shadow-[0_4px_0_#6B4423,inset_0_2px_6px_rgba(255,255,255,0.35)] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110 sm:mt-24 sm:h-[72px] sm:w-[72px]">
                  <div className="flex h-12 w-12 flex-col items-center justify-center rounded-full border border-[#FFE07D]/85 sm:h-14 sm:w-14">
                    <Heart className="h-4 w-4 fill-[#FFE07D] text-[#FFE07D]" />
                    <span className="font-display text-xs font-bold leading-none text-[#FFF7DB] sm:text-sm">
                      51
                    </span>
                  </div>
                </div>

                {/* Zona de dedicatoria escrita a mano en el frente del sobre */}
                <div className="relative z-10 px-6 pb-8 pt-5 text-center sm:px-10 sm:pb-10">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8B572A]">
                    PARA EL MEJOR PAPÁ DEL MUNDO
                  </p>
                  <h3 className="mt-1 font-hand text-3xl font-bold text-[#4A2C16] sm:text-4xl">
                    Tu carta de cumpleaños 51, pa
                  </h3>
                  <p className="mt-2 text-xs font-bold text-[#6B4423] sm:text-sm">
                    Con todo mi cariño, de tu hijo mayor · 11 de diciembre de 2026
                  </p>
                  <p className="mt-3 text-xs font-semibold text-[#8B572A]">
                    Toca el sobre o el botón de abajo para romper el sello
                  </p>
                </div>
              </div>

              <div className="mt-6 flex justify-center">
                <button
                  type="button"
                  onClick={openLetter}
                  className="kawaii-btn inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-gradient-to-r from-[#FFE07D] via-[#F4C95D] to-[#FFE07D] px-6 py-3 font-display text-sm font-bold text-[#4A2C16] sm:px-8 sm:py-3.5 sm:text-base"
                >
                  <MailOpen className="h-4 w-4 sm:h-5 sm:w-5" />
                  Abrir el sobre y leer tu carta
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
