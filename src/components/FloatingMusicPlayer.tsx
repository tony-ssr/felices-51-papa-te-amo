import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  ListMusic,
  Music,
  Pause,
  Play,
  Shuffle,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";
import { SONGS } from "../data/songs";

interface FloatingMusicPlayerProps {
  currentSongIndex: number;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  onSelectSong: (index: number) => void;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrev: () => void;
  onShuffle: () => void;
  onSeek: (time: number) => void;
  onVolumeChange: (vol: number) => void;
  onToggleMute: () => void;
}

function fmt(sec: number) {
  const s = Math.max(0, Math.floor(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export function FloatingMusicPlayer({
  currentSongIndex,
  isPlaying,
  currentTime,
  duration,
  volume,
  isMuted,
  onSelectSong,
  onTogglePlay,
  onNext,
  onPrev,
  onShuffle,
  onSeek,
  onVolumeChange,
  onToggleMute,
}: FloatingMusicPlayerProps) {
  const [expanded, setExpanded] = useState(false);
  const [showList, setShowList] = useState(false);
  const song = SONGS[currentSongIndex];
  const maxDur = duration || song.duration || 100;

  return (
    <div className="fixed bottom-4 left-4 z-50 flex flex-col items-start gap-2.5 sm:bottom-6 sm:left-6">
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            className="kawaii-card w-[calc(100vw-2rem)] max-w-[330px] overflow-hidden rounded-3xl bg-[#FFFDF5]/96 p-4 backdrop-blur-md"
          >
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#FFE07D] text-[#4A2C16]">
                  <Music className="h-3.5 w-3.5" />
                </span>
                <span className="font-display text-xs font-bold uppercase tracking-wider text-[#8B572A]">
                  Radio Finca de Papá
                </span>
              </div>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                aria-label="Minimizar reproductor"
                className="cursor-pointer rounded-full bg-[#FFF5CC] p-1 text-[#6B4423] transition hover:bg-[#FFE07D]"
              >
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border-2 border-[#F4C95D] bg-[#FFF8DC] p-2.5">
              <img
                src={song.cover}
                alt={`Portada de ${song.title}`}
                className="h-14 w-14 shrink-0 rounded-xl border-2 border-[#6B4423] object-cover shadow-sm"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-sm font-bold text-[#4A2C16]">
                  {song.title}
                </p>
                <p className="truncate text-xs font-semibold text-[#8B572A]">
                  {song.artist}
                </p>
                <p className="mt-0.5 line-clamp-1 text-[11px] italic text-[#9C6B3B]">
                  {song.dedication}
                </p>
              </div>
            </div>

            {/* Progreso */}
            <div className="mt-3">
              <input
                type="range"
                min={0}
                max={maxDur}
                value={Math.min(currentTime, maxDur)}
                onChange={(e) => onSeek(Number(e.target.value))}
                aria-label="Progreso de la canción"
                className="h-2 w-full cursor-pointer accent-[#2E7D52]"
              />
              <div className="mt-0.5 flex justify-between text-[11px] font-bold text-[#8B572A]">
                <span>{fmt(currentTime)}</span>
                <span>{fmt(maxDur)}</span>
              </div>
            </div>

            {/* Controles */}
            <div className="mt-2 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={onShuffle}
                title="Canción aleatoria"
                aria-label="Canción aleatoria"
                className="cursor-pointer rounded-full bg-[#FFF0F3] p-2 text-[#6B4423] transition hover:bg-[#FAD0D8]"
              >
                <Shuffle className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onPrev}
                  title="Anterior"
                  aria-label="Canción anterior"
                  className="kawaii-btn cursor-pointer rounded-full bg-[#FFF5CC] p-2 text-[#4A2C16]"
                >
                  <SkipBack className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onTogglePlay}
                  title={isPlaying ? "Pausar" : "Reproducir"}
                  aria-label={isPlaying ? "Pausar música" : "Reproducir música"}
                  className="kawaii-btn flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#FFE07D] text-[#4A2C16]"
                >
                  {isPlaying ? (
                    <Pause className="h-5 w-5" />
                  ) : (
                    <Play className="ml-0.5 h-5 w-5 fill-current" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  title="Siguiente"
                  aria-label="Siguiente canción"
                  className="kawaii-btn cursor-pointer rounded-full bg-[#FFF5CC] p-2 text-[#4A2C16]"
                >
                  <SkipForward className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setShowList((s) => !s)}
                title="Lista de canciones"
                aria-label="Ver todas las canciones"
                className={`cursor-pointer rounded-full p-2 transition ${
                  showList
                    ? "bg-[#FFE07D] text-[#4A2C16]"
                    : "bg-[#EBF8F0] text-[#2E7D52] hover:bg-[#C8EBD4]"
                }`}
              >
                <ListMusic className="h-4 w-4" />
              </button>
            </div>

            {/* Volumen */}
            <div className="mt-3 flex items-center gap-2 rounded-2xl bg-[#FFF8DC] px-3 py-1.5">
              <button
                type="button"
                onClick={onToggleMute}
                aria-label={isMuted ? "Activar sonido" : "Silenciar"}
                className="cursor-pointer text-[#6B4423] hover:text-[#4A2C16]"
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.02}
                value={isMuted ? 0 : volume}
                onChange={(e) => onVolumeChange(Number(e.target.value))}
                aria-label="Volumen"
                className="h-1.5 w-full cursor-pointer accent-[#D9534F]"
              />
              <span className="w-8 text-right text-[11px] font-bold text-[#8B572A]">
                {Math.round((isMuted ? 0 : volume) * 100)}%
              </span>
            </div>

            {/* Lista compacta */}
            {showList && (
              <div className="mt-3 max-h-44 space-y-1 overflow-y-auto rounded-2xl border border-[#F4C95D] bg-[#FFFDF9] p-1.5">
                {SONGS.map((item, idx) => {
                  const active = idx === currentSongIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectSong(idx)}
                      className={`flex w-full cursor-pointer items-center gap-2 rounded-xl px-2 py-1.5 text-left transition ${
                        active
                          ? "bg-[#FFE07D] font-bold text-[#4A2C16]"
                          : "hover:bg-[#FFF5CC]"
                      }`}
                    >
                      <img
                        src={item.cover}
                        alt=""
                        className="h-7 w-7 rounded-lg object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-bold text-[#4A2C16]">
                          {idx + 1}. {item.title}
                        </p>
                        <p className="truncate text-[10px] text-[#8B572A]">
                          {item.artist}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pastilla mini inferior izquierda */}
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          aria-label="Abrir mini reproductor de música"
          className="group relative flex cursor-pointer items-center gap-2 rounded-full border-[2.5px] border-[#6B4423] bg-[#FFFDF5]/95 p-1 pr-3 shadow-[0_4px_0_#6B4423] backdrop-blur-md transition hover:-translate-y-0.5 sm:p-1.5 sm:pr-3.5"
        >
          <div className="relative h-11 w-11 shrink-0 sm:h-12 sm:w-12">
            <img
              src="/chibis/sticker-disco-vinilo-cafe.webp"
              alt="Disco giratorio de café"
              className={`h-full w-full rounded-full object-contain ${
                isPlaying ? "animate-spin-vinyl" : "animate-spin-vinyl-paused"
              }`}
            />
            {isPlaying && (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 animate-bounce items-center justify-center rounded-full border border-[#6B4423] bg-[#FFE07D] text-[9px] font-bold">
                ♪
              </span>
            )}
          </div>
          <div className="max-w-[110px] text-left sm:max-w-[140px]">
            <p className="truncate font-display text-xs font-bold text-[#4A2C16]">
              {song.title}
            </p>
            <p className="truncate text-[10px] font-semibold text-[#8B572A]">
              {isPlaying ? "Sonando ♫" : "Abrir música"}
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={onTogglePlay}
          title={isPlaying ? "Pausar" : "Reproducir"}
          aria-label={isPlaying ? "Pausar música" : "Reproducir música"}
          className="kawaii-btn flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#FFE07D] text-[#4A2C16]"
        >
          {isPlaying ? (
            <Pause className="h-4 w-4" />
          ) : (
            <Play className="ml-0.5 h-4 w-4 fill-current" />
          )}
        </button>
      </div>
    </div>
  );
}
