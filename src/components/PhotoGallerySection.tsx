import { useMemo, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import type { Swiper as SwiperInstance } from "swiper";
import { Camera, Pause, Play, Search, Sparkles } from "lucide-react";
import { AnimatedScenicBackground } from "./AnimatedScenicBackground";
import { InteractiveSticker } from "./InteractiveSticker";
import { PhotoLightboxModal } from "./PhotoLightboxModal";
import {
  PHOTO_CATEGORIES,
  PHOTOS,
  type PhotoCategory,
  type PhotoItem,
} from "../data/photos";
import { STICKERS } from "../data/stickers";

export function PhotoGallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<PhotoCategory>("Todas");
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [carouselPlaying, setCarouselPlaying] = useState(true);
  const [activePhoto, setActivePhoto] = useState<PhotoItem | null>(null);
  const swiperRef = useRef<SwiperInstance | null>(null);

  const featuredPhotos = useMemo(
    () => PHOTOS.filter((p) => p.featured),
    []
  );

  const filteredPhotos = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PHOTOS.filter((p) => {
      const catOk = selectedCategory === "Todas" || p.category === selectedCategory;
      const qOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.caption.toLowerCase().includes(q) ||
        p.people.toLowerCase().includes(q) ||
        p.dateLabel.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [selectedCategory, query]);

  const isFiltered = selectedCategory !== "Todas" || query.trim().length > 0;
  const visiblePhotos =
    isFiltered || showAll ? filteredPhotos : filteredPhotos.slice(0, 12);

  const toggleCarouselAutoplay = () => {
    const sw = swiperRef.current;
    if (!sw) return;
    if (carouselPlaying) {
      sw.autoplay.stop();
      setCarouselPlaying(false);
    } else {
      sw.autoplay.start();
      setCarouselPlaying(true);
    }
  };

  const navigateModal = (delta: number) => {
    if (!activePhoto || filteredPhotos.length === 0) return;
    const pool = filteredPhotos.some((p) => p.id === activePhoto.id)
      ? filteredPhotos
      : PHOTOS;
    const idx = pool.findIndex((p) => p.id === activePhoto.id);
    const nextIdx = (idx + delta + pool.length) % pool.length;
    setActivePhoto(pool[nextIdx]);
  };

  return (
    <section
      id="fotos"
      className="relative scroll-mt-24 overflow-hidden px-4 py-16 sm:px-6 sm:py-24"
    >
      <AnimatedScenicBackground
        imageSrc="/fondos/bg-puente-juanambu.webp"
        alt="Puente de Juanambú cruzando el cañón de Nariño"
        atmosphere="canyon-clouds"
        scrimClassName="bg-[#FFFDF5]/78"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#6B4423] bg-[#FFE07D] px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#4A2C16]">
            <Camera className="h-3.5 w-3.5" />
            97 Recuerdos Reales
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#4A2C16] sm:text-5xl">
            Álbum de Nuestros Mejores Momentos
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm font-semibold text-[#5C3A21] sm:text-base">
            Cada fotografía cuenta un pedazo de nuestra vida juntos. Toca cualquier carta
            para abrir el recuerdo completo.
          </p>
        </div>

        {/* Carrusel automático cada 5 segundos */}
        <div className="kawaii-card mt-10 rounded-[2rem] bg-[#FFFDF5]/95 p-4 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-[#4A2C16] sm:text-base">
              <Sparkles className="h-4 w-4 text-[#D9534F]" />
              Carrusel Automático (cambia cada 5 segundos)
            </span>
            <button
              type="button"
              onClick={toggleCarouselAutoplay}
              className="kawaii-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#EBF8F0] px-3.5 py-1 text-xs font-bold text-[#2E7D52]"
            >
              {carouselPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  Pausar carrusel
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" />
                  Reanudar carrusel
                </>
              )}
            </button>
          </div>

          <Swiper
            modules={[Autoplay, Navigation, Pagination]}
            onSwiper={(sw) => {
              swiperRef.current = sw;
            }}
            autoplay={{ delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
            navigation
            pagination={{ clickable: true }}
            loop
            spaceBetween={16}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 2 },
              1100: { slidesPerView: 3 },
            }}
            className="pb-10"
          >
            {featuredPhotos.map((photo) => (
              <SwiperSlide key={photo.id}>
                <button
                  type="button"
                  onClick={() => setActivePhoto(photo)}
                  className="group block w-full cursor-pointer overflow-hidden rounded-3xl border-2 border-[#6B4423] bg-[#FFF8E6] text-left shadow-[0_4px_0_#6B4423] transition hover:-translate-y-1"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4E7D1]">
                    <img
                      src={photo.src}
                      alt={photo.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      style={{ objectPosition: photo.objectPosition }}
                    />
                    <span className="absolute left-2.5 top-2.5 rounded-full border border-[#6B4423]/60 bg-[#FFFDF5]/92 px-2.5 py-0.5 text-[11px] font-bold text-[#4A2C16]">
                      {photo.category}
                    </span>
                  </div>
                  <div className="p-3.5">
                    <h3 className="truncate font-display text-base font-bold text-[#4A2C16]">
                      {photo.title}
                    </h3>
                    <p className="mt-0.5 line-clamp-2 text-xs font-semibold text-[#5C3A21]">
                      {photo.caption}
                    </p>
                  </div>
                </button>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Filtros y buscador */}
        <div className="mt-10 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {PHOTO_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`cursor-pointer rounded-full border-2 border-[#6B4423] px-3.5 py-1.5 font-display text-xs font-bold transition sm:text-sm ${
                    active
                      ? "bg-[#FFE07D] text-[#4A2C16] shadow-[0_3px_0_#6B4423]"
                      : "bg-[#FFFDF5]/92 text-[#5C3A21] hover:bg-[#FFF5CC]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="mx-auto flex w-full max-w-md items-center gap-2 rounded-full border-2 border-[#6B4423] bg-[#FFFDF5] px-4 py-2 shadow-sm">
            <Search className="h-4 w-4 text-[#8B572A]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por persona, lugar, año o recuerdo..."
              className="w-full bg-transparent text-sm font-semibold text-[#4A2C16] placeholder-[#9C6B3B] focus:outline-none"
            />
          </div>
        </div>

        {/* Grilla de tarjetas con rostro centrado */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visiblePhotos.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActivePhoto(photo)}
              className="kawaii-card group flex cursor-pointer flex-col overflow-hidden rounded-3xl bg-[#FFFDF5] text-left transition hover:-translate-y-1"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden border-b-2 border-[#6B4423] bg-[#F4E7D1]">
                <img
                  src={photo.src}
                  alt={photo.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  style={{ objectPosition: photo.objectPosition }}
                />
                <span className="absolute right-2.5 top-2.5 rounded-full border border-[#6B4423]/60 bg-[#FFE07D]/95 px-2.5 py-0.5 text-[11px] font-bold text-[#4A2C16]">
                  {photo.dateLabel}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#2E7D52]">
                    {photo.category}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#4A2C16]">
                    {photo.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs font-semibold leading-relaxed text-[#5C3A21]">
                    {photo.caption}
                  </p>
                </div>
                <p className="mt-3 text-[11px] font-bold text-[#8B572A]">
                  Toca para abrir la foto completa →
                </p>
              </div>
            </button>
          ))}
        </div>

        {filteredPhotos.length === 0 && (
          <div className="kawaii-card mx-auto mt-8 max-w-md rounded-3xl bg-[#FFFDF5] p-6 text-center">
            <p className="font-display text-lg font-bold text-[#4A2C16]">
              No encontré fotos con esa búsqueda.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("Todas");
                setQuery("");
              }}
              className="kawaii-btn mt-3 cursor-pointer rounded-full bg-[#FFE07D] px-4 py-1.5 text-xs font-bold text-[#4A2C16]"
            >
              Ver todas las 97 fotos
            </button>
          </div>
        )}

        {!isFiltered && filteredPhotos.length > 12 && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAll((s) => !s)}
              className="kawaii-btn cursor-pointer rounded-full bg-[#FFE07D] px-6 py-3 font-display text-sm font-bold text-[#4A2C16]"
            >
              {showAll
                ? "Mostrar menos fotos"
                : `Ver todas las ${filteredPhotos.length} fotos del álbum`}
            </button>
          </div>
        )}

        {/* Stickers temáticos del puente y mascotas */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
          <InteractiveSticker
            sticker={STICKERS.puenteJuanambu}
            imgClassName="h-20 w-20"
            bubbleAlign="left"
            labelHint="Puente de Juanambú"
          />
          <InteractiveSticker
            sticker={STICKERS.papaJoven}
            imgClassName="h-20 w-16"
            bubbleAlign="center"
            labelHint="Papá joven"
          />
          <InteractiveSticker
            sticker={STICKERS.blueYAurora}
            imgClassName="h-20 w-20"
            bubbleAlign="center"
            labelHint="Blue y Aurora"
          />
          <InteractiveSticker
            sticker={STICKERS.carnavalNarino}
            imgClassName="h-20 w-20"
            bubbleAlign="right"
            labelHint="Carnaval"
          />
        </div>
      </div>

      <PhotoLightboxModal
        photo={activePhoto}
        onClose={() => setActivePhoto(null)}
        onPrev={() => navigateModal(-1)}
        onNext={() => navigateModal(1)}
      />
    </section>
  );
}
