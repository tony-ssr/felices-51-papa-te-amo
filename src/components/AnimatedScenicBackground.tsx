export type AtmosphereType =
  | "sunrise-rays"
  | "coffee-breeze"
  | "river-mist"
  | "canyon-clouds"
  | "lake-shimmer"
  | "sanctuary-glow"
  | "sunset-fireflies"
  | "starry-night";

interface AnimatedScenicBackgroundProps {
  imageSrc: string;
  alt: string;
  atmosphere: AtmosphereType;
  scrimClassName?: string;
}

export function AnimatedScenicBackground({
  imageSrc,
  alt,
  atmosphere,
  scrimClassName = "bg-[#FFFDF5]/72",
}: AnimatedScenicBackgroundProps) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Imagen panorámica con movimiento continuo tipo cinemagraph */}
      <img
        src={imageSrc}
        alt={alt}
        loading="lazy"
        className="animate-ken-burns h-full w-full object-cover object-center"
      />

      {/* Capas atmosféricas vivas según cada paisaje de Nariño */}
      {(atmosphere === "sunrise-rays" || atmosphere === "sanctuary-glow") && (
        <div
          className="animate-sunbeam absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(255,224,125,0.65) 0%, rgba(244,201,93,0.18) 55%, transparent 75%)",
          }}
        />
      )}

      {(atmosphere === "canyon-clouds" ||
        atmosphere === "sunrise-rays" ||
        atmosphere === "river-mist") && (
        <div className="animate-cloud-drift absolute inset-x-0 top-0 h-44 opacity-50">
          <div className="mx-auto mt-4 h-24 w-[80%] rounded-full bg-gradient-to-r from-transparent via-white/70 to-transparent blur-2xl" />
        </div>
      )}

      {(atmosphere === "lake-shimmer" || atmosphere === "river-mist") && (
        <div
          className="animate-water-shimmer absolute inset-x-0 bottom-0 h-56"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, rgba(180,226,242,0.35) 55%, rgba(255,253,245,0.6) 100%)",
          }}
        />
      )}

      {(atmosphere === "coffee-breeze" || atmosphere === "sunset-fireflies") && (
        <div className="absolute inset-0">
          <span className="animate-float-gentle absolute left-[12%] top-[22%] h-3 w-3 rounded-full bg-[#FFE07D]/80 blur-[1px]" />
          <span
            className="animate-float-gentle absolute left-[78%] top-[28%] h-3.5 w-3.5 rounded-full bg-[#F4C95D]/80 blur-[1px]"
            style={{ animationDelay: "1.4s" }}
          />
          <span
            className="animate-float-gentle absolute left-[35%] top-[72%] h-2.5 w-2.5 rounded-full bg-[#69C98D]/70 blur-[1px]"
            style={{ animationDelay: "2.2s" }}
          />
          <span
            className="animate-float-gentle absolute left-[86%] top-[68%] h-3 w-3 rounded-full bg-[#FFE07D]/75 blur-[1px]"
            style={{ animationDelay: "0.9s" }}
          />
        </div>
      )}

      {atmosphere === "starry-night" && (
        <div className="absolute inset-0">
          <span className="animate-pulse absolute left-[10%] top-[14%] h-2 w-2 rounded-full bg-[#FFE07D] shadow-[0_0_12px_#FFE07D]" />
          <span
            className="animate-pulse absolute left-[28%] top-[22%] h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_8px_#fff]"
            style={{ animationDelay: "0.7s" }}
          />
          <span
            className="animate-pulse absolute left-[62%] top-[16%] h-2 w-2 rounded-full bg-[#FFE07D] shadow-[0_0_14px_#FFE07D]"
            style={{ animationDelay: "1.3s" }}
          />
          <span
            className="animate-pulse absolute left-[84%] top-[26%] h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_10px_#fff]"
            style={{ animationDelay: "1.9s" }}
          />
          <span
            className="animate-float-gentle absolute left-[22%] bottom-[26%] h-2.5 w-2.5 rounded-full bg-[#F4C95D] shadow-[0_0_14px_#F4C95D]"
            style={{ animationDelay: "0.4s" }}
          />
          <span
            className="animate-float-gentle absolute right-[18%] bottom-[30%] h-2.5 w-2.5 rounded-full bg-[#F4C95D] shadow-[0_0_14px_#F4C95D]"
            style={{ animationDelay: "1.6s" }}
          />
        </div>
      )}

      {/* Velo de contraste para asegurar lectura cómoda */}
      <div className={`absolute inset-0 backdrop-blur-[1.5px] ${scrimClassName}`} />
    </div>
  );
}
