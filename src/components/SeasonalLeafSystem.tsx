import { useEffect, useRef, useState } from "react";

export type SeasonMode = "auto" | "primavera" | "verano" | "otono" | "invierno";
type ActiveSeason = Exclude<SeasonMode, "auto">;

interface SeasonConfig {
  label: string;
  emoji: string;
  leafFill: string;
  leafStroke: string;
  veinColor: string;
  particles: string[];
}

export const SEASON_CONFIGS: Record<ActiveSeason, SeasonConfig> = {
  primavera: {
    label: "Primavera",
    emoji: "🌸",
    leafFill: "#69C98D",
    leafStroke: "#2E7D52",
    veinColor: "#D9F7E4",
    particles: ["#69C98D", "#A5E8BD", "#F28FA4", "#FFE07D"],
  },
  verano: {
    label: "Verano",
    emoji: "☀️",
    leafFill: "#F4C95D",
    leafStroke: "#7A4B25",
    veinColor: "#FFF5CC",
    particles: ["#F4C95D", "#FFE07D", "#7ED39B", "#F59E42"],
  },
  otono: {
    label: "Otoño",
    emoji: "🍂",
    leafFill: "#E07A38",
    leafStroke: "#5C3A21",
    veinColor: "#FDE2B8",
    particles: ["#E07A38", "#D9534F", "#F4C95D", "#A8562A"],
  },
  invierno: {
    label: "Invierno",
    emoji: "❄️",
    leafFill: "#7CC5DF",
    leafStroke: "#2B607A",
    veinColor: "#EAF6FB",
    particles: ["#7CC5DF", "#B4E2F2", "#FFFFFF", "#D8EEF7"],
  },
};

const SEASON_ORDER: ActiveSeason[] = ["primavera", "verano", "otono", "invierno"];

interface LeafParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vrot: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  ambient?: boolean;
}

interface SeasonalLeafSystemProps {
  seasonMode: SeasonMode;
  onActiveSeasonChange?: (season: ActiveSeason) => void;
}

export function SeasonalLeafSystem({
  seasonMode,
  onActiveSeasonChange,
}: SeasonalLeafSystemProps) {
  const [autoIndex, setAutoIndex] = useState(0);
  const [hasFinePointer, setHasFinePointer] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: -120, y: -120 });
  const [isPressed, setIsPressed] = useState(false);
  const [isInteractiveHover, setIsInteractiveHover] = useState(false);
  const [cursorAngle, setCursorAngle] = useState(-15);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<LeafParticle[]>([]);
  const activeSeason: ActiveSeason =
    seasonMode === "auto" ? SEASON_ORDER[autoIndex] : seasonMode;
  const activeSeasonRef = useRef<ActiveSeason>(activeSeason);

  useEffect(() => {
    activeSeasonRef.current = activeSeason;
    onActiveSeasonChange?.(activeSeason);
  }, [activeSeason, onActiveSeasonChange]);

  useEffect(() => {
    if (seasonMode !== "auto") return;
    const id = window.setInterval(() => {
      setAutoIndex((prev) => (prev + 1) % SEASON_ORDER.length);
    }, 16000);
    return () => window.clearInterval(id);
  }, [seasonMode]);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    setHasFinePointer(fine);
    if (fine) {
      document.body.classList.add("custom-leaf-cursor-active");
    }

    let lastEmit = 0;
    let lastX = 0;
    let lastY = 0;

    const spawnBurst = (x: number, y: number, count: number) => {
      const cfg = SEASON_CONFIGS[activeSeasonRef.current];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
        const speed = 1.2 + Math.random() * 2.2;
        particlesRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.7,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.14,
          life: 0,
          maxLife: 34 + Math.random() * 20,
          size: 5 + Math.random() * 4.5,
          color: cfg.particles[i % cfg.particles.length],
        });
      }
      if (particlesRef.current.length > 110) {
        particlesRef.current.splice(0, particlesRef.current.length - 110);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      if (fine) {
        setCursorPos({ x: e.clientX, y: e.clientY });
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        if (Math.hypot(dx, dy) > 2) {
          const deg = Math.max(-45, Math.min(25, dx * 0.8 - 15));
          setCursorAngle(deg);
          lastX = e.clientX;
          lastY = e.clientY;
        }
        const target = e.target as HTMLElement | null;
        setIsInteractiveHover(
          Boolean(target?.closest('a, button, [role="button"], input, select'))
        );
      }

      const now = performance.now();
      if (now - lastEmit > 34) {
        lastEmit = now;
        const cfg = SEASON_CONFIGS[activeSeasonRef.current];
        particlesRef.current.push({
          x: e.clientX + (Math.random() - 0.5) * 10,
          y: e.clientY + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 1.1,
          vy: 0.4 + Math.random() * 1.2,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.1,
          life: 0,
          maxLife: 34 + Math.random() * 18,
          size: 4.5 + Math.random() * 3.5,
          color: cfg.particles[Math.floor(Math.random() * cfg.particles.length)],
        });
        if (particlesRef.current.length > 110) {
          particlesRef.current.shift();
        }
      }
    };

    const onMouseDown = (e: MouseEvent) => {
      setIsPressed(true);
      spawnBurst(e.clientX, e.clientY, 10);
    };
    const onMouseUp = () => setIsPressed(false);

    const onTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) spawnBurst(t.clientX, t.clientY, 11);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mouseup", onMouseUp, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });

    return () => {
      document.body.classList.remove("custom-leaf-cursor-active");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("touchstart", onTouchStart);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;
    let ambientTimer = 0;

    const drawLeaf = (p: LeafParticle, alpha: number) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.strokeStyle = "rgba(74, 44, 22, 0.35)";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      const s = p.size;
      ctx.moveTo(0, -s);
      ctx.quadraticCurveTo(s * 0.9, -s * 0.25, 0, s);
      ctx.quadraticCurveTo(-s * 0.9, -s * 0.25, 0, -s);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    };

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ambientTimer++;
      if (ambientTimer % 28 === 0) {
        const cfg = SEASON_CONFIGS[activeSeasonRef.current];
        particlesRef.current.push({
          x: Math.random() * canvas.width,
          y: -14,
          vx: (Math.random() - 0.35) * 0.9,
          vy: 0.75 + Math.random() * 0.95,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.04,
          life: 0,
          maxLife: 240,
          size: 5 + Math.random() * 4.5,
          color: cfg.particles[Math.floor(Math.random() * cfg.particles.length)],
          ambient: true,
        });
      }

      const arr = particlesRef.current;
      for (let i = arr.length - 1; i >= 0; i--) {
        const p = arr[i];
        p.x += p.vx + (p.ambient ? Math.sin(p.life * 0.04) * 0.45 : 0);
        p.y += p.vy;
        if (!p.ambient) p.vy += 0.03;
        p.rot += p.vrot;
        p.life++;

        const progress = p.life / p.maxLife;
        const alpha = p.ambient
          ? Math.min(0.62, Math.sin(progress * Math.PI) * 0.8)
          : Math.max(0, 1 - progress);

        if (progress >= 1 || p.y > canvas.height + 24) {
          arr.splice(i, 1);
          continue;
        }
        drawLeaf(p, alpha);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const cfg = SEASON_CONFIGS[activeSeason];

  return (
    <>
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-[9990]"
        aria-hidden="true"
      />
      {hasFinePointer && (
        <div
          className="pointer-events-none fixed left-0 top-0 z-[9999] transition-transform duration-75 ease-out"
          style={{
            transform: `translate3d(${cursorPos.x - 10}px, ${cursorPos.y - 6}px, 0) scale(${
              isPressed ? 0.84 : isInteractiveHover ? 1.24 : 1
            }) rotate(${cursorAngle}deg)`,
          }}
          aria-hidden="true"
        >
          <svg
            width="30"
            height="30"
            viewBox="0 0 36 36"
            className="drop-shadow-[0_3px_5px_rgba(74,44,22,0.35)]"
          >
            <path
              d="M6 6 C22 5, 31 15, 30 30 C16 31, 6 22, 6 6 Z"
              fill={cfg.leafFill}
              stroke={cfg.leafStroke}
              strokeWidth="2.5"
              strokeLinejoin="round"
              style={{ transition: "fill 1.4s ease, stroke 1.4s ease" }}
            />
            <path
              d="M7 7 C15 15, 22 22, 29 29"
              fill="none"
              stroke={cfg.veinColor}
              strokeWidth="1.8"
              strokeLinecap="round"
              style={{ transition: "stroke 1.4s ease" }}
            />
            <path
              d="M14 14 L21 12 M17 17 L15 24 M21 21 L26 19"
              fill="none"
              stroke={cfg.veinColor}
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
        </div>
      )}
    </>
  );
}
