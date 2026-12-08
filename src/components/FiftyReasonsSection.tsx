import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart, Search, Sparkles } from "lucide-react";
import { AnimatedScenicBackground } from "./AnimatedScenicBackground";
import { InteractiveSticker } from "./InteractiveSticker";
import {
  REASON_CATEGORIES,
  REASONS,
  type LoveReason,
  type ReasonCategory,
} from "../data/reasons";
import { STICKERS } from "../data/stickers";

const CARD_PASTELS = [
  "bg-[#FFFDF5]",
  "bg-[#FFF7E6]",
  "bg-[#EBF8F0]",
  "bg-[#FFF0F3]",
  "bg-[#EAF6FB]",
];

export function FiftyReasonsSection() {
  const [selectedCat, setSelectedCat] = useState<"Todas" | ReasonCategory>("Todas");
  const [search, setSearch] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [featuredReason, setFeaturedReason] = useState<LoveReason | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return REASONS.filter((r) => {
      const catOk = selectedCat === "Todas" || r.category === selectedCat;
      const qOk =
        !q ||
        r.text.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        String(r.id) === q;
      return catOk && qOk;
    });
  }, [selectedCat, search]);

  const isFiltered = selectedCat !== "Todas" || search.trim().length > 0;
  const visibleReasons = isFiltered || showAll ? filtered : filtered.slice(0, 12);

  const pickRandomReason = () => {
    const chosen = REASONS[Math.floor(Math.random() * REASONS.length)];
    setFeaturedReason(chosen);
    confetti({
      particleCount: 40,
      spread: 65,
      origin: { x: 0.5, y: 0.58 },
      colors: ["#F4C95D", "#4CA973", "#F28FA4", "#FFE07D"],
    });
  };

  return (
    <section
      id="razones"
      className="relative scroll-mt-24 overflow-hidden px-4 py-16 sm:px-6 sm:py-24"
    >
      <AnimatedScenicBackground
        imageSrc="/fondos/bg-santuario-las-lajas.webp"
        alt="Santuario de Las Lajas y montañas del sur de Nariño"
        atmosphere="sanctuary-glow"
        scrimClassName="bg-[#FFFDF5]/80"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#6B4423] bg-[#FFE07D] px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#4A2C16]">
            <Heart className="h-3.5 w-3.5 fill-[#D9534F] text-[#D9534F]" />
            50 Motivos Reales (y me faltan miles más)
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#4A2C16] sm:text-5xl">
            50 Razones Por Las Que Te Amo, Papá
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm font-semibold text-[#5C3A21] sm:text-base">
            Cada una nace de lo que eres: tu rectitud, tu humildad, tus manos
            trabajadoras, tu sabiduría y ese corazón gigante que nunca nos falla.
          </p>

          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={pickRandomReason}
              className="kawaii-btn inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#FAD0D8] px-6 py-3 font-display text-sm font-bold text-[#4A2C16] sm:text-base"
            >
              <Sparkles className="h-4 w-4 text-[#D9534F]" />
              Sacar una razón sorpresa al azar
            </button>
          </div>
        </div>

        {/* Tarjeta destacada al azar */}
        <AnimatePresence mode="wait">
          {featuredReason && (
            <motion.div
              key={featuredReason.id}
              initial={{ opacity: 0, scale: 0.92, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              className="kawaii-card mx-auto mt-6 flex max-w-2xl flex-col items-center gap-4 rounded-3xl bg-[#FFFDF5] p-6 text-center sm:flex-row sm:text-left"
            >
              <img
                src="/chibis/chibi-papa-superheroe.webp"
                alt="Papá Héroe"
                className="sticker-shadow h-24 w-24 shrink-0 object-contain"
              />
              <div>
                <span className="inline-block rounded-full border border-[#6B4423]/40 bg-[#FFE07D] px-3 py-0.5 text-[11px] font-bold text-[#4A2C16]">
                  Razón #{featuredReason.id} · {featuredReason.category}
                </span>
                <p className="mt-2 font-display text-lg font-bold leading-snug text-[#4A2C16] sm:text-xl">
                  {featuredReason.emoji} {featuredReason.text}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Filtros y búsqueda */}
        <div className="mt-8 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {REASON_CATEGORIES.map((cat) => {
              const active = selectedCat === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCat(cat)}
                  className={`cursor-pointer rounded-full border-2 border-[#6B4423] px-3.5 py-1.5 font-display text-xs font-bold transition sm:text-sm ${
                    active
                      ? "bg-[#FFE07D] text-[#4A2C16] shadow-[0_3px_0_#6B4423]"
                      : "bg-[#FFFDF5]/95 text-[#5C3A21] hover:bg-[#FFF5CC]"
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
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar una razón o número (ej. 15, café, humildad)..."
              className="w-full bg-transparent text-sm font-semibold text-[#4A2C16] placeholder-[#9C6B3B] focus:outline-none"
            />
          </div>
        </div>

        {/* Grilla de razones */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleReasons.map((reason, idx) => (
            <motion.div
              key={reason.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35 }}
              className={`kawaii-card flex flex-col justify-between rounded-3xl p-5 ${
                CARD_PASTELS[idx % CARD_PASTELS.length]
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#6B4423] bg-[#FFE07D] font-display text-xs font-bold text-[#4A2C16]">
                    {reason.id}
                  </span>
                  <span className="rounded-full border border-[#6B4423]/30 bg-white/80 px-2.5 py-0.5 text-[11px] font-bold text-[#2E7D52]">
                    {reason.category}
                  </span>
                </div>
                <p className="mt-3 text-sm font-bold leading-relaxed text-[#4A2C16]">
                  <span className="mr-1.5 text-base">{reason.emoji}</span>
                  {reason.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {!isFiltered && filtered.length > 12 && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAll((s) => !s)}
              className="kawaii-btn cursor-pointer rounded-full bg-[#EBF8F0] px-6 py-3 font-display text-sm font-bold text-[#2E7D52]"
            >
              {showAll
                ? "Ver menos razones"
                : `Desplegar las ${filtered.length} razones completas`}
            </button>
          </div>
        )}

        {/* Pines de Nariño y fauna */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
          <InteractiveSticker
            sticker={STICKERS.santuarioLajas}
            imgClassName="h-20 w-20"
            bubbleAlign="left"
            labelHint="Las Lajas"
          />
          <InteractiveSticker
            sticker={STICKERS.cuyNarinense}
            imgClassName="h-20 w-20"
            bubbleAlign="center"
            labelHint="Cuy andino"
          />
          <InteractiveSticker
            sticker={STICKERS.gallinaPollitos}
            imgClassName="h-20 w-20"
            bubbleAlign="center"
            labelHint="La finca"
          />
          <InteractiveSticker
            sticker={STICKERS.floraAndina}
            imgClassName="h-20 w-20"
            bubbleAlign="right"
            labelHint="Orquídea"
          />
        </div>
      </div>
    </section>
  );
}
