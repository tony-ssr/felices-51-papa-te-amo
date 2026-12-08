import { motion } from "framer-motion";
import { BookOpen, Quote } from "lucide-react";
import { AnimatedScenicBackground } from "./AnimatedScenicBackground";
import { InteractiveSticker } from "./InteractiveSticker";
import { STORY_CHAPTERS } from "../data/storyChapters";
import { STICKERS } from "../data/stickers";

export function FamilyStorySection() {
  return (
    <section
      id="historia"
      className="relative scroll-mt-24 overflow-hidden px-4 py-16 sm:px-6 sm:py-24"
    >
      <AnimatedScenicBackground
        imageSrc="/fondos/bg-nacedero-bosque.webp"
        alt="Manantial y bosque andino con caída de agua"
        atmosphere="river-mist"
        scrimClassName="bg-[#FFFDF5]/78"
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#6B4423] bg-[#EBF8F0] px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#2E7D52]">
            <BookOpen className="h-3.5 w-3.5" />
            De Juanambú a Chachagüí
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#4A2C16] sm:text-5xl">
            Tu Historia, Nuestro Orgullo
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm font-semibold text-[#5C3A21] sm:text-base">
            Cada etapa de tus 51 años habla de esfuerzo limpio, humildad y un amor gigante
            por nuestra casa.
          </p>
        </div>

        {/* Línea de tiempo */}
        <div className="relative mt-12 space-y-8 before:absolute before:bottom-4 before:left-5 before:top-4 before:w-1 before:rounded-full before:bg-[#6B4423]/45 md:before:left-1/2 md:before:-translate-x-1/2">
          {STORY_CHAPTERS.map((ch, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <motion.div
                key={ch.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
                className={`relative flex flex-col md:flex-row ${
                  isLeft ? "md:justify-start" : "md:justify-end"
                }`}
              >
                <div className="absolute left-5 top-6 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#6B4423] bg-[#FFE07D] font-display text-xs font-bold text-[#4A2C16] shadow-sm md:left-1/2">
                  {ch.id}
                </div>

                <div className="ml-12 md:ml-0 md:w-[46%]">
                  <div className={`kawaii-card rounded-3xl p-5 sm:p-6 ${ch.accentBg}`}>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="inline-block rounded-full border border-[#6B4423]/50 bg-[#FFFDF5] px-3 py-0.5 text-[11px] font-bold text-[#8B572A]">
                          {ch.badge} · {ch.date}
                        </span>
                        <h3 className="mt-2 font-display text-xl font-bold text-[#4A2C16]">
                          {ch.title}
                        </h3>
                      </div>
                      <img
                        src={ch.sticker}
                        alt={ch.title}
                        loading="lazy"
                        className="sticker-shadow h-16 w-16 shrink-0 object-contain sm:h-20 sm:w-20"
                      />
                    </div>

                    <p className="mt-2.5 text-sm font-semibold leading-relaxed text-[#5C3A21]">
                      {ch.description}
                    </p>

                    <div className="mt-3 rounded-2xl border border-[#6B4423]/30 bg-[#FFFDF5]/90 p-3">
                      <div className="flex items-start gap-2">
                        <Quote className="mt-0.5 h-4 w-4 shrink-0 text-[#2E7D52]" />
                        <p className="font-hand text-xl font-bold leading-snug text-[#4A2C16]">
                          “{ch.quote}”
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Stickers de la región de Nariño */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6">
          <InteractiveSticker
            sticker={STICKERS.buesacoChachagui}
            imgClassName="h-20 w-20"
            bubbleAlign="left"
            labelHint="Buesaco y Chachagüí"
          />
          <InteractiveSticker
            sticker={STICKERS.tablonMesas}
            imgClassName="h-20 w-20"
            bubbleAlign="center"
            labelHint="El Tablón y Las Mesas"
          />
          <InteractiveSticker
            sticker={STICKERS.abuelaEvelia}
            imgClassName="h-20 w-20"
            bubbleAlign="center"
            labelHint="Abuelita Evelia"
          />
          <InteractiveSticker
            sticker={STICKERS.ramaCafeColibri}
            imgClassName="h-20 w-20"
            bubbleAlign="right"
            labelHint="Colibrí cafetero"
          />
        </div>
      </div>
    </section>
  );
}
