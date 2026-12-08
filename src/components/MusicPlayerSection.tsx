import { Disc3, Music, Pause, Play, Shuffle, Volume2 } from "lucide-react";
import { AnimatedScenicBackground } from "./AnimatedScenicBackground";
import { InteractiveSticker } from "./InteractiveSticker";
import { SONGS } from "../data/songs";
import { STICKERS } from "../data/stickers";

interface MusicPlayerSectionProps {
  currentSongIndex: number;
  isPlaying: boolean;
  onSelectSong: (index: number) => void;
  onTogglePlay: () => void;
  onShuffle: () => void;
}

function formatTime(sec: number) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${String(rem).padStart(2, "0")}`;
}

export function MusicPlayerSection({
  currentSongIndex,
  isPlaying,
  onSelectSong,
  onTogglePlay,
  onShuffle,
}: MusicPlayerSectionProps) {
  const activeSong = SONGS[currentSongIndex];

  return (
    <section
      id="musica"
      className="relative scroll-mt-24 overflow-hidden px-4 py-16 sm:px-6 sm:py-24"
    >
      <AnimatedScenicBackground
        imageSrc="/fondos/bg-chachagui-noche-musica.webp"
        alt="Noche estrellada sobre el cañón de Juanambú en Nariño"
        atmosphere="starry-night"
        scrimClassName="bg-[#1B253A]/52"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="text-center text-[#FFFDF5]">
          <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#6B4423] bg-[#FFE07D] px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#4A2C16]">
            <Music className="h-3.5 w-3.5" />
            29 Canciones Dedicadas Para Ti
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#FFFDF5] drop-shadow sm:text-5xl">
            Tu Banda Sonora de 51 Años
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm font-semibold text-[#FFF5CC] sm:text-base">
            Cada canción del 1 al 29 fue elegida pensando en ti. Este reproductor y el
            mini-disco de la esquina inferior izquierda funcionan juntos al mismo tiempo.
          </p>
        </div>

        {/* Tarjeta de canción sonando actualmente */}
        <div className="kawaii-card mt-8 flex flex-col items-center justify-between gap-5 rounded-[2rem] bg-[#FFFDF5]/96 p-5 sm:flex-row sm:p-6">
          <div className="flex items-center gap-4">
            <div className="relative shrink-0">
              <img
                src={activeSong.cover}
                alt={`Portada de ${activeSong.title}`}
                className="h-20 w-20 rounded-2xl border-2 border-[#6B4423] object-cover shadow-md sm:h-24 sm:w-24"
              />
              <span
                className={`absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#6B4423] bg-[#FFE07D] ${
                  isPlaying ? "animate-spin-vinyl" : ""
                }`}
              >
                <Disc3 className="h-4 w-4 text-[#4A2C16]" />
              </span>
            </div>

            <div className="min-w-0">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#EBF8F0] px-2.5 py-0.5 text-[11px] font-bold text-[#2E7D52]">
                <Volume2 className="h-3 w-3" />
                Pista {activeSong.id} de {SONGS.length} ·{" "}
                {isPlaying ? "Sonando ahora" : "En pausa"}
              </span>
              <h3 className="mt-1 font-display text-xl font-bold text-[#4A2C16] sm:text-2xl">
                {activeSong.title}
              </h3>
              <p className="text-xs font-bold text-[#8B572A] sm:text-sm">
                {activeSong.artist} · {formatTime(activeSong.duration)}
              </p>
              <p className="mt-1 text-xs font-semibold italic text-[#5C3A21] sm:text-sm">
                “{activeSong.dedication}”
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={onShuffle}
              className="kawaii-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#FFF5CC] px-4 py-2.5 text-xs font-bold text-[#4A2C16]"
            >
              <Shuffle className="h-4 w-4" />
              Aleatoria
            </button>
            <button
              type="button"
              onClick={onTogglePlay}
              className="kawaii-btn inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#FFE07D] px-6 py-3 font-display text-sm font-bold text-[#4A2C16]"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-4 w-4" />
                  Pausar
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 fill-current" />
                  Reproducir
                </>
              )}
            </button>
          </div>
        </div>

        {/* Lista de las 29 canciones con portadas */}
        <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {SONGS.map((song, idx) => {
            const selected = idx === currentSongIndex;
            return (
              <button
                key={song.id}
                type="button"
                onClick={() => (selected ? onTogglePlay() : onSelectSong(idx))}
                className={`kawaii-card group flex cursor-pointer items-center gap-3.5 rounded-2xl p-3 text-left transition hover:-translate-y-0.5 ${
                  selected ? "bg-[#FFE8A3]" : "bg-[#FFFDF5]/95 hover:bg-[#FFF7E6]"
                }`}
              >
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 border-[#6B4423]">
                  <img
                    src={song.cover}
                    alt={song.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-[#4A2C16]/35 text-[#FFFDF5] opacity-0 transition group-hover:opacity-100">
                    {selected && isPlaying ? (
                      <Pause className="h-5 w-5" />
                    ) : (
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    )}
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-[#2E7D52]">
                      #{String(song.id).padStart(2, "0")}
                    </span>
                    <span className="text-[11px] font-bold text-[#8B572A]">
                      {formatTime(song.duration)}
                    </span>
                  </div>
                  <p className="truncate font-display text-sm font-bold text-[#4A2C16]">
                    {song.title}
                  </p>
                  <p className="truncate text-xs font-semibold text-[#7A4B25]">
                    {song.artist}
                  </p>
                  <p className="mt-0.5 line-clamp-1 text-[11px] italic text-[#5C3A21]">
                    {song.dedication}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Stickers musicales */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
          <InteractiveSticker
            sticker={STICKERS.papaMusica}
            imgClassName="h-24 w-20"
            bubbleAlign="left"
          />
          <InteractiveSticker
            sticker={STICKERS.discoVinilo}
            imgClassName="h-20 w-20"
            bubbleAlign="center"
          />
          <InteractiveSticker
            sticker={STICKERS.papaMamaCafe}
            imgClassName="h-22 w-22"
            bubbleAlign="right"
          />
        </div>
      </div>
    </section>
  );
}
