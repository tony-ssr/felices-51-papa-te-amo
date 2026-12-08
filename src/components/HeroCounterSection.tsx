import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Cake, CalendarHeart, MapPin, Sparkles } from "lucide-react";
import { AnimatedScenicBackground } from "./AnimatedScenicBackground";
import { InteractiveSticker } from "./InteractiveSticker";
import { STICKERS } from "../data/stickers";

const BIRTH_DATE = new Date("1975-12-11T00:00:00-05:00");
const BIRTHDAY_51 = new Date("2026-12-11T00:00:00-05:00");

interface AgeSnapshot {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalDays: number;
  reached51: boolean;
  daysTo51: number;
}

function computeCalendarAge(now: Date): AgeSnapshot {
  let years = now.getFullYear() - BIRTH_DATE.getFullYear();
  let months = now.getMonth() - BIRTH_DATE.getMonth();
  let days = now.getDate() - BIRTH_DATE.getDate();

  if (days < 0) {
    const prevMonthLastDay = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    days += prevMonthLastDay;
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }

  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();
  const totalDays = Math.floor((now.getTime() - BIRTH_DATE.getTime()) / (1000 * 60 * 60 * 24));
  const reached51 = now.getTime() >= BIRTHDAY_51.getTime();
  const daysTo51 = Math.max(
    0,
    Math.ceil((BIRTHDAY_51.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
  );

  return { years, months, days, hours, minutes, seconds, totalDays, reached51, daysTo51 };
}

export function HeroCounterSection() {
  const [age, setAge] = useState<AgeSnapshot>(() => computeCalendarAge(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => {
      setAge(computeCalendarAge(new Date()));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const barMonths = age.reached51 ? 11 : Math.min(11, age.months);
  const barPercent = (barMonths / 11) * 100;

  const counterUnits = [
    { label: "Años", value: age.years, bg: "bg-[#FFE07D]" },
    { label: "Meses", value: age.months, bg: "bg-[#EBF8F0]" },
    { label: "Días", value: age.days, bg: "bg-[#FFF5CC]" },
    { label: "Horas", value: String(age.hours).padStart(2, "0"), bg: "bg-[#EAF6FB]" },
    { label: "Minutos", value: String(age.minutes).padStart(2, "0"), bg: "bg-[#FAD0D8]" },
    { label: "Segundos", value: String(age.seconds).padStart(2, "0"), bg: "bg-[#FFE07D]" },
  ];

  return (
    <section
      id="inicio"
      className="relative overflow-hidden px-4 pb-16 pt-24 sm:px-6 sm:pb-24 sm:pt-28"
    >
      <AnimatedScenicBackground
        imageSrc="/fondos/bg-cafetal-chachagui.webp"
        alt="Cafetal verde en las montañas colombianas"
        atmosphere="coffee-breeze"
        scrimClassName="bg-gradient-to-b from-[#FFFDF5]/78 via-[#FFFDF5]/68 to-[#FFF7E6]/82"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Foto principal + stickers */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55 }}
            className="relative flex flex-col items-center lg:col-span-5"
          >
            <div className="kawaii-card relative w-full max-w-sm overflow-hidden rounded-[2rem] bg-[#FFFDF5] p-3">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] border-2 border-[#6B4423] bg-[#FFF5CC]">
                <img
                  src="/fotos/01-cumpleanos-50-papa/cumpleanos-50-papa-familia-torta.webp"
                  alt="Antony Nativel Salcedo Chávez con su familia celebrando"
                  className="h-full w-full object-cover"
                  style={{ objectPosition: "52% 28%" }}
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#4A2C16]/85 via-[#4A2C16]/40 to-transparent p-4 text-left text-[#FFFDF5]">
                  <p className="font-hand text-2xl font-bold leading-none">
                    Antony Nativel Salcedo Chávez
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#FFE07D]">
                    <MapPin className="h-3.5 w-3.5" />
                    Juanambú, Buesaco · Chachagüí, Nariño
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
              <InteractiveSticker sticker={STICKERS.papaCafetero} imgClassName="h-20 w-16" bubbleAlign="left" />
              <InteractiveSticker sticker={STICKERS.papaSuperheroe} imgClassName="h-20 w-20" bubbleAlign="center" />
              <InteractiveSticker sticker={STICKERS.papaRafaLuna} imgClassName="h-20 w-20" bubbleAlign="center" />
              <InteractiveSticker sticker={STICKERS.papaBlueAurora} imgClassName="h-20 w-20" bubbleAlign="right" />
            </div>
          </motion.div>

          {/* Contador en vivo + barra de 0 a 11 meses */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <div className="kawaii-card rounded-[2.2rem] bg-[#FFFDF5]/95 p-6 backdrop-blur-md sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#6B4423] bg-[#FFE07D] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#4A2C16]">
                  <Cake className="h-3.5 w-3.5 text-[#D9534F]" />
                  ¡Feliz Cumpleaños, Pa!
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-[#2E7D52] bg-[#EBF8F0] px-3 py-1 text-xs font-bold text-[#2E7D52]">
                  <CalendarHeart className="h-3.5 w-3.5" />
                  {age.reached51
                    ? "¡Ya llegaste a tus 51 años!"
                    : `A solo ${age.daysTo51} días de tus 51`}
                </span>
              </div>

              <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-[#4A2C16] sm:text-5xl">
                51 años dándonos el mejor ejemplo de vida
              </h1>

              <p className="mt-2 text-sm font-semibold leading-relaxed text-[#5C3A21] sm:text-base">
                Desde aquel 11 de diciembre de 1975 en que naciste en Juanambú, mira todo
                el tiempo tan bonito que llevas alegrándonos la existencia:
              </p>

              <div className="mt-5 grid grid-cols-3 gap-2.5 sm:grid-cols-6">
                {counterUnits.map((unit) => (
                  <div
                    key={unit.label}
                    className={`rounded-2xl border-2 border-[#6B4423] ${unit.bg} px-2 py-3 text-center shadow-[0_3px_0_#6B4423]`}
                  >
                    <p className="font-display text-2xl font-bold text-[#4A2C16] sm:text-3xl">
                      {unit.value}
                    </p>
                    <p className="mt-0.5 text-[11px] font-bold uppercase tracking-wider text-[#6B4423]">
                      {unit.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border-2 border-[#6B4423] bg-[#FFF8E6] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[#4A2C16] sm:text-sm">
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles className="h-4 w-4 text-[#D9534F]" />
                    Tu vuelta al sol rumbo al 51 (0 a 11 meses)
                  </span>
                  <span className="rounded-full border border-[#6B4423] bg-[#FFE07D] px-2.5 py-0.5 text-xs">
                    {barMonths} / 11 meses
                  </span>
                </div>

                <div className="relative mt-3 h-6 w-full overflow-hidden rounded-full border-2 border-[#6B4423] bg-[#FFFDF5]">
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: `${barPercent}%` }}
                    transition={{ duration: 1.6, ease: "easeOut" }}
                    className="relative h-full rounded-full bg-gradient-to-r from-[#4CA973] via-[#F4C95D] to-[#D9534F]"
                  >
                    <span className="absolute inset-0 animate-pulse bg-white/25" />
                  </motion.div>
                </div>

                <div className="mt-2 flex justify-between text-[10px] font-bold text-[#8B572A] sm:text-xs">
                  {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((m) => (
                    <span key={m} className={m <= barMonths ? "text-[#2E7D52]" : "opacity-55"}>
                      {m}
                    </span>
                  ))}
                  <span className="text-[#D9534F]">🎂 51</span>
                </div>

                <p className="mt-2 text-center text-xs font-semibold text-[#6B4423]">
                  Ya son <strong className="text-[#2E7D52]">{age.totalDays.toLocaleString("es-CO")}</strong> días
                  haciendo de nuestra casa el lugar más feliz, pa.
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-around gap-3 pt-1">
                <InteractiveSticker sticker={STICKERS.papaCumple51} imgClassName="h-16 w-14 sm:h-20 sm:w-16" bubbleAlign="left" />
                <InteractiveSticker sticker={STICKERS.mamaMaricel} imgClassName="h-16 w-16 sm:h-20 sm:w-20" bubbleAlign="center" />
                <InteractiveSticker sticker={STICKERS.saraSaludando} imgClassName="h-16 w-16 sm:h-20 sm:w-20" bubbleAlign="center" />
                <InteractiveSticker sticker={STICKERS.papaHijoCafe} imgClassName="h-16 w-16 sm:h-20 sm:w-20" bubbleAlign="center" />
                <InteractiveSticker sticker={STICKERS.tazaSombrero} imgClassName="h-16 w-14 sm:h-20 sm:w-16" bubbleAlign="right" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
