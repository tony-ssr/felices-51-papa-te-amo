interface AnimatedSectionDividerProps {
  variant: "diagonal-left" | "straight" | "diagonal-right";
  palette?: "cafetal" | "oro" | "laguna" | "atardecer";
  messages: string[];
  reverse?: boolean;
}

const PALETTE_STYLES = {
  cafetal: "bg-[#2E7D52] text-[#FFFDF5] border-[#4A2C16]",
  oro: "bg-[#FFE07D] text-[#4A2C16] border-[#6B4423]",
  laguna: "bg-[#EAF6FB] text-[#2B607A] border-[#2B607A]",
  atardecer: "bg-[#FAD0D8] text-[#4A2C16] border-[#6B4423]",
};

export function AnimatedSectionDivider({
  variant,
  palette = "oro",
  messages,
  reverse = false,
}: AnimatedSectionDividerProps) {
  const tiltClass =
    variant === "diagonal-left"
      ? "-rotate-1.5 scale-[1.03]"
      : variant === "diagonal-right"
        ? "rotate-1.5 scale-[1.03]"
        : "";

  const repeated = [...messages, ...messages, ...messages];

  return (
    <div className="relative z-20 -my-3 overflow-hidden py-3" aria-hidden="true">
      <div
        className={`border-y-[2.5px] py-2.5 shadow-sm ${PALETTE_STYLES[palette]} ${tiltClass}`}
      >
        <div
          className={`${
            reverse ? "animate-marquee-reverse" : "animate-marquee"
          } flex items-center gap-7 whitespace-nowrap font-display text-xs font-bold tracking-wide sm:text-sm`}
        >
          {repeated.map((msg, i) => (
            <span key={i} className="inline-flex items-center gap-3">
              <span>{msg}</span>
              <span className="opacity-70">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
