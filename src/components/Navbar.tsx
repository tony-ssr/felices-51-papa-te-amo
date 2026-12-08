import { useEffect, useState } from "react";
import { Menu, X, Sparkles, Eye, EyeOff } from "lucide-react";
import { SEASON_CONFIGS, type SeasonMode } from "./SeasonalLeafSystem";

interface NavbarProps {
  stickersVisible: boolean;
  onToggleStickers: () => void;
  seasonMode: SeasonMode;
  onChangeSeason: (mode: SeasonMode) => void;
}

const NAV_LINKS = [
  { href: "#inicio", label: "Inicio" },
  { href: "#historia", label: "Historia" },
  { href: "#fotos", label: "Fotos" },
  { href: "#videos", label: "Videos" },
  { href: "#razones", label: "50 Razones" },
  { href: "#carta", label: "Carta" },
  { href: "#musica", label: "Música" },
];

const SEASON_CHOICES: { value: SeasonMode; label: string; title: string }[] = [
  { value: "auto", label: "Auto", title: "Cambio automático de estaciones" },
  { value: "primavera", label: SEASON_CONFIGS.primavera.emoji, title: "Primavera" },
  { value: "verano", label: SEASON_CONFIGS.verano.emoji, title: "Verano" },
  { value: "otono", label: SEASON_CONFIGS.otono.emoji, title: "Otoño" },
  { value: "invierno", label: SEASON_CONFIGS.invierno.emoji, title: "Invierno" },
];

export function Navbar({
  stickersVisible,
  onToggleStickers,
  seasonMode,
  onChangeSeason,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setScrollPct(max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="pointer-events-none fixed left-0 right-0 top-3 z-50 mx-auto max-w-6xl px-3 sm:px-6">
      <nav
        aria-label="Navegación principal"
        className="pointer-events-auto relative flex items-center justify-between gap-2 rounded-full border-[2.5px] border-[#6B4423] bg-[#FFFDF5]/95 px-3 py-2 shadow-[0_5px_0_#6B4423] backdrop-blur-md sm:px-4"
      >
        {/* Marca */}
        <a
          href="#inicio"
          className="flex shrink-0 items-center gap-2 rounded-full bg-[#FFF5CC] px-2.5 py-1 transition hover:scale-105"
        >
          <img
            src="/icono/favicon-64.png"
            alt="Logo 51 años papá"
            className="h-7 w-7 rounded-full object-contain"
          />
          <span className="font-display text-xs font-bold text-[#4A2C16] sm:text-sm">
            Felices 51, Papá
          </span>
        </a>

        {/* Enlaces escritorio */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-1.5 font-display text-xs font-semibold text-[#5C3A21] transition hover:bg-[#FFE07D] hover:text-[#4A2C16] xl:text-sm"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Controles */}
        <div className="flex items-center gap-1.5">
          {/* Selector estación de hoja */}
          <div
            className="hidden items-center gap-0.5 rounded-full border border-[#6B4423]/40 bg-[#FFF8DC] p-0.5 sm:flex"
            role="group"
            aria-label="Estación de las hojas"
          >
            {SEASON_CHOICES.map((opt) => {
              const active = seasonMode === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  title={opt.title}
                  onClick={() => onChangeSeason(opt.value)}
                  className={`cursor-pointer rounded-full px-2 py-0.5 text-[11px] font-bold transition ${
                    active
                      ? "bg-[#FFE07D] text-[#4A2C16] shadow-xs"
                      : "text-[#7A4B25] hover:bg-[#FFF0BA]"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Toggle stickers flotantes */}
          <button
            type="button"
            onClick={onToggleStickers}
            title={stickersVisible ? "Ocultar stickers flotantes" : "Mostrar stickers flotantes"}
            aria-label={stickersVisible ? "Ocultar stickers flotantes" : "Mostrar stickers flotantes"}
            className="kawaii-btn flex cursor-pointer items-center gap-1 rounded-full bg-[#EBF8F0] px-2.5 py-1 text-xs font-bold text-[#2E7D52]"
          >
            {stickersVisible ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            <span className="hidden md:inline">Stickers</span>
          </button>

          {/* Menú móvil */}
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Abrir menú"
            className="kawaii-btn flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#FFE07D] text-[#4A2C16] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {/* Barra de progreso de lectura */}
        <div className="pointer-events-none absolute bottom-0 left-5 right-5 h-1 overflow-hidden rounded-full bg-[#FFE8A3]/55">
          <div
            className="h-full bg-gradient-to-r from-[#4CA973] via-[#F4C95D] to-[#D9534F] transition-all duration-150"
            style={{ width: `${scrollPct}%` }}
          />
        </div>
      </nav>

      {/* Menú desplegable móvil */}
      {mobileOpen && (
        <div className="kawaii-card pointer-events-auto mt-2 rounded-3xl bg-[#FFFDF5]/98 p-4 backdrop-blur-md lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center rounded-2xl border border-[#6B4423]/40 bg-[#FFF8E6] px-3 py-2 font-display text-sm font-bold text-[#4A2C16] transition hover:bg-[#FFE07D]"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#6B4423]/30 bg-[#EBF8F0] px-3 py-2">
            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#2E7D52]">
              <Sparkles className="h-3.5 w-3.5" />
              Estación de hojas:
            </span>
            <div className="flex items-center gap-1">
              {SEASON_CHOICES.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onChangeSeason(opt.value)}
                  className={`cursor-pointer rounded-full px-2 py-0.5 text-xs font-bold ${
                    seasonMode === opt.value
                      ? "bg-[#FFE07D] text-[#4A2C16] border border-[#6B4423]"
                      : "text-[#4A2C16]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
