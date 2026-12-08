import { useState } from "react";
import { motion } from "framer-motion";
import { MailOpen, Mail, Heart } from "lucide-react";
import { AnimatedScenicBackground } from "./AnimatedScenicBackground";
import { InteractiveSticker } from "./InteractiveSticker";
import { BIRTHDAY_LETTER } from "../data/letter";
import { STICKERS } from "../data/stickers";

export function BirthdayLetterSection() {
  const [opened, setOpened] = useState(true);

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
            Carta de Cumpleaños para Mi Papá
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm font-semibold text-[#5C3A21]">
            Escrita desde el fondo de mi corazón para celebrar tus 51 años.
          </p>

          <div className="mt-4">
            <button
              type="button"
              onClick={() => setOpened((o) => !o)}
              className="kawaii-btn inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#FFE07D] px-5 py-2 text-xs font-bold text-[#4A2C16] sm:text-sm"
            >
              {opened ? (
                <>
                  <Mail className="h-4 w-4" />
                  Doblar el sobre
                </>
              ) : (
                <>
                  <MailOpen className="h-4 w-4" />
                  Abrir la carta
                </>
              )}
            </button>
          </div>
        </div>

        {opened ? (
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="kawaii-card bg-paper-letter relative mt-8 rounded-[2.2rem] p-6 sm:p-10 md:p-12"
          >
            {/* Sello postal decorativo */}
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
                imgClassName="h-20 w-20"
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
                <InteractiveSticker
                  sticker={STICKERS.papaHijoAbrazo}
                  imgClassName="h-20 w-16"
                  bubbleAlign="center"
                />
                <InteractiveSticker
                  sticker={STICKERS.familiaCelebracion}
                  imgClassName="h-20 w-24"
                  bubbleAlign="right"
                />
              </div>
            </div>
          </motion.article>
        ) : (
          <motion.button
            type="button"
            onClick={() => setOpened(true)}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="kawaii-card mx-auto mt-8 flex w-full max-w-lg cursor-pointer flex-col items-center gap-4 rounded-[2rem] bg-[#FFFDF5] p-10 text-center transition hover:-translate-y-1"
          >
            <Mail className="h-14 w-14 text-[#D9534F]" />
            <p className="font-display text-2xl font-bold text-[#4A2C16]">
              Tienes una carta cerrada para ti, papá
            </p>
            <span className="kawaii-btn rounded-full bg-[#FFE07D] px-5 py-2 text-sm font-bold text-[#4A2C16]">
              Toca aquí para leerla
            </span>
          </motion.button>
        )}
      </div>
    </section>
  );
}
