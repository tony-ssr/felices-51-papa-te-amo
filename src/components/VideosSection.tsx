import { useState } from "react";
import { motion } from "framer-motion";
import { Film, Play, Clock } from "lucide-react";
import { AnimatedScenicBackground } from "./AnimatedScenicBackground";
import { InteractiveSticker } from "./InteractiveSticker";
import { VideoPlayerModal } from "./VideoPlayerModal";
import { VIDEOS, type VideoItem } from "../data/videos";
import { STICKERS } from "../data/stickers";

interface VideosSectionProps {
  onPauseBackgroundMusic: () => void;
}

export function VideosSection({ onPauseBackgroundMusic }: VideosSectionProps) {
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  const openVideo = (video: VideoItem) => {
    onPauseBackgroundMusic();
    setActiveVideo(video);
  };

  return (
    <section
      id="videos"
      className="relative scroll-mt-24 overflow-hidden px-4 py-16 sm:px-6 sm:py-24"
    >
      <AnimatedScenicBackground
        imageSrc="/fondos/bg-laguna-cocha.webp"
        alt="Laguna de la Cocha e Isla La Corota en Nariño"
        atmosphere="lake-shimmer"
        scrimClassName="bg-[#EAF6FB]/72"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#6B4423] bg-[#EAF6FB] px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#2B607A]">
            <Film className="h-3.5 w-3.5" />
            Recuerdos en Movimiento
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#4A2C16] sm:text-5xl">
            Nuestros Videos Especiales
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm font-semibold text-[#5C3A21] sm:text-base">
            Tres grabaciones que guardan nuestra finca, a Rafita y Gary jugando, tu
            cumpleaños 50 y el homenaje que te hice en 2020. Al abrir un video la música
            se pausa sola para que lo escuches perfecto.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {VIDEOS.map((video, idx) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="kawaii-card flex flex-col overflow-hidden rounded-[2rem] bg-[#FFFDF5]"
            >
              <button
                type="button"
                onClick={() => openVideo(video)}
                className="group relative aspect-video w-full cursor-pointer overflow-hidden border-b-2 border-[#6B4423] bg-[#24160C] focus:outline-none"
                aria-label={`Reproducir ${video.title}`}
              >
                <img
                  src={video.poster}
                  alt={video.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-[#4A2C16]/25 transition group-hover:bg-[#4A2C16]/15">
                  <span className="kawaii-btn flex h-14 w-14 items-center justify-center rounded-full bg-[#FFE07D] text-[#4A2C16] transition group-hover:scale-110">
                    <Play className="ml-0.5 h-6 w-6 fill-current" />
                  </span>
                </div>
                <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full border border-[#6B4423] bg-[#FFFDF5]/95 px-2.5 py-0.5 text-xs font-bold text-[#4A2C16]">
                  <Clock className="h-3 w-3" />
                  {video.durationLabel}
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <span className="inline-block rounded-full border border-[#2E7D52]/40 bg-[#EBF8F0] px-3 py-0.5 text-[11px] font-bold text-[#2E7D52]">
                    {video.era}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#4A2C16]">
                    {video.title}
                  </h3>
                  <p className="mt-2 text-sm font-semibold leading-relaxed text-[#5C3A21]">
                    {video.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => openVideo(video)}
                  className="kawaii-btn mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#FFE07D] px-4 py-2.5 font-display text-sm font-bold text-[#4A2C16]"
                >
                  <Play className="h-4 w-4 fill-current" />
                  Ver video ahora
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
          <InteractiveSticker
            sticker={STICKERS.lagunaCocha}
            imgClassName="h-20 w-20"
            bubbleAlign="left"
            labelHint="Laguna de la Cocha"
          />
          <InteractiveSticker
            sticker={STICKERS.rafaBlanco}
            imgClassName="h-20 w-20"
            bubbleAlign="center"
            labelHint="Rafa (mi Tito)"
          />
          <InteractiveSticker
            sticker={STICKERS.lunaPerrita}
            imgClassName="h-20 w-20"
            bubbleAlign="center"
            labelHint="Luna"
          />
          <InteractiveSticker
            sticker={STICKERS.papaFinca}
            imgClassName="h-20 w-18"
            bubbleAlign="right"
            labelHint="Papá en Chachagüí"
          />
        </div>
      </div>

      <VideoPlayerModal
        video={activeVideo}
        onClose={() => setActiveVideo(null)}
      />
    </section>
  );
}
