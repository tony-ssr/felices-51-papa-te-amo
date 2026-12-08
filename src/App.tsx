import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SONGS } from "./data/songs";
import { SeasonalLeafSystem, type SeasonMode } from "./components/SeasonalLeafSystem";
import { WelcomeScreen } from "./components/WelcomeScreen";
import { Navbar } from "./components/Navbar";
import { FloatingStickers } from "./components/FloatingStickers";
import { HeroCounterSection } from "./components/HeroCounterSection";
import { AnimatedSectionDivider } from "./components/AnimatedSectionDivider";
import { FamilyStorySection } from "./components/FamilyStorySection";
import { PhotoGallerySection } from "./components/PhotoGallerySection";
import { VideosSection } from "./components/VideosSection";
import { FiftyReasonsSection } from "./components/FiftyReasonsSection";
import { BirthdayLetterSection } from "./components/BirthdayLetterSection";
import { MusicPlayerSection } from "./components/MusicPlayerSection";
import { FloatingMusicPlayer } from "./components/FloatingMusicPlayer";
import { ScrollToTopButton } from "./components/ScrollToTopButton";
import { FooterSection } from "./components/FooterSection";

export function App() {
  const [view, setView] = useState<"welcome" | "main">("welcome");
  const [seasonMode, setSeasonMode] = useState<SeasonMode>("auto");
  const [stickersVisible, setStickersVisible] = useState(true);

  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(SONGS[0].duration);
  const [volume, setVolume] = useState(0.75);
  const [isMuted, setIsMuted] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentSong = SONGS[currentSongIndex];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.play().catch(() => {
        setIsPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, [isPlaying, currentSongIndex]);

  const handleEnterMain = useCallback(() => {
    setView("main");
    setIsPlaying(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleReplayWelcome = useCallback(() => {
    setView("welcome");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleSelectSong = useCallback((idx: number) => {
    setCurrentSongIndex(idx);
    setCurrentTime(0);
    setIsPlaying(true);
  }, []);

  const handleTogglePlay = useCallback(() => {
    setIsPlaying((p) => !p);
  }, []);

  const handlePauseMusic = useCallback(() => {
    setIsPlaying(false);
  }, []);

  const handleNext = useCallback(() => {
    setCurrentSongIndex((i) => (i + 1) % SONGS.length);
    setCurrentTime(0);
    setIsPlaying(true);
  }, []);

  const handlePrev = useCallback(() => {
    setCurrentSongIndex((i) => (i - 1 + SONGS.length) % SONGS.length);
    setCurrentTime(0);
    setIsPlaying(true);
  }, []);

  const handleShuffle = useCallback(() => {
    setCurrentSongIndex((i) => {
      if (SONGS.length <= 1) return 0;
      let next = i;
      while (next === i) {
        next = Math.floor(Math.random() * SONGS.length);
      }
      return next;
    });
    setCurrentTime(0);
    setIsPlaying(true);
  }, []);

  const handleSeek = useCallback((time: number) => {
    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = time;
    }
    setCurrentTime(time);
  }, []);

  const handleVolumeChange = useCallback((v: number) => {
    setIsMuted(false);
    setVolume(v);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#FFFDF5] text-[#4A2C16]">
      <audio
        ref={audioRef}
        src={currentSong.src}
        preload="metadata"
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={handleNext}
      />

      <SeasonalLeafSystem seasonMode={seasonMode} />

      <AnimatePresence mode="wait">
        {view === "welcome" ? (
          <motion.div
            key="view-welcome"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.4 }}
          >
            <WelcomeScreen onEnterMain={handleEnterMain} />
          </motion.div>
        ) : (
          <motion.div
            key="view-main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45 }}
          >
            <Navbar
              stickersVisible={stickersVisible}
              onToggleStickers={() => setStickersVisible((v) => !v)}
              seasonMode={seasonMode}
              onChangeSeason={setSeasonMode}
            />

            <FloatingStickers visible={stickersVisible} />

            <main>
              <HeroCounterSection />

              <AnimatedSectionDivider
                variant="diagonal-left"
                palette="cafetal"
                messages={[
                  "☕ ¡Felices 51 años al mejor papá del planeta!",
                  "🌄 Orgullo puro de Juanambú, Buesaco y Chachagüí",
                  "💛 Gracias por enseñarnos a caminar derechos y humildes, pa",
                  "🎉 11 de diciembre de 1975 al 11 de diciembre de 2026",
                ]}
              />

              <FamilyStorySection />

              <AnimatedSectionDivider
                variant="straight"
                palette="oro"
                reverse
                messages={[
                  "📸 Cada foto aquí guarda risas y abrazos nuestros",
                  "🐾 El Rafa blanquito, la Luna, el Blue y la Aurora también te celebran",
                  "🎓 Tus madrugadas nos dieron el título y las metas cumplidas",
                  "🌿 Eres mi papá, mi amigo y mi héroe de verdad",
                ]}
              />

              <PhotoGallerySection />

              <AnimatedSectionDivider
                variant="diagonal-right"
                palette="laguna"
                messages={[
                  "🎬 Nuestros videos en la finca y en tu cumple 50",
                  "🌊 Qué linda nuestra tierra nariñense desde Juanambú hasta La Cocha",
                  "☕ Un tinto contigo en el corredor sabe a gloria, viejo",
                  "💛 Te amo con todo el corazón, pa",
                ]}
              />

              <VideosSection onPauseBackgroundMusic={handlePauseMusic} />

              <AnimatedSectionDivider
                variant="diagonal-left"
                palette="atardecer"
                reverse
                messages={[
                  "✨ 50 razones bien sentidas (y me quedo corto contigo)",
                  "⛪ Que Dios y la vida nos te cuiden sanito muchísimos años",
                  "💪 Un hombre luchador que siempre está firme con su hogar",
                  "🤝 Para ti todos valemos lo mismo, gracias por esa lección",
                ]}
              />

              <FiftyReasonsSection />

              <AnimatedSectionDivider
                variant="straight"
                palette="cafetal"
                messages={[
                  "💌 Una carta escrita desde el alma de tu hijo mayor",
                  "🌱 Todo el amor que sembraste hoy florece en nuestra casa",
                  "🙏 Ojalá nunca me faltes ni nos faltes a nosotros, papá",
                  "☕ ¡Felices 51 años, Antony Nativel!",
                ]}
              />

              <BirthdayLetterSection />

              <AnimatedSectionDivider
                variant="diagonal-right"
                palette="oro"
                reverse
                messages={[
                  "🎵 29 canciones del 1 al 29 puestas con todo mi cariño",
                  "🎸 Súbele al volumen que hoy celebramos tus 51, viejo hermoso",
                  "💛 De Antony Stiven, Maricel, la Sara y la abuelita Evelia",
                  "🎂 ¡Feliz cumpleaños número 51, papá!",
                ]}
              />

              <MusicPlayerSection
                currentSongIndex={currentSongIndex}
                isPlaying={isPlaying}
                onSelectSong={handleSelectSong}
                onTogglePlay={handleTogglePlay}
                onShuffle={handleShuffle}
              />
            </main>

            <FooterSection onReplayWelcome={handleReplayWelcome} />

            <FloatingMusicPlayer
              currentSongIndex={currentSongIndex}
              isPlaying={isPlaying}
              currentTime={currentTime}
              duration={duration}
              volume={volume}
              isMuted={isMuted}
              onSelectSong={handleSelectSong}
              onTogglePlay={handleTogglePlay}
              onNext={handleNext}
              onPrev={handlePrev}
              onShuffle={handleShuffle}
              onSeek={handleSeek}
              onVolumeChange={handleVolumeChange}
              onToggleMute={() => setIsMuted((m) => !m)}
            />

            <ScrollToTopButton />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
