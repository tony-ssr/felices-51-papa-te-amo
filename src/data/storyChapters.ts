export interface StoryChapter {
  id: number;
  badge: string;
  date: string;
  title: string;
  description: string;
  quote: string;
  sticker: string;
  accentBg: string;
}

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 1,
    badge: "Tus Raíces",
    date: "11 de diciembre de 1975",
    title: "De Juanambú, Buesaco, para el mundo",
    description:
      "Allá entre las montañas verdes de Juanambú llegaste a este mundo de la mano de mi abuelita Evelia. Desde peladito trajiste esa fuerza noble y alegre de la gente buena de nuestro sur nariñense.",
    quote: "Juanambú te dio la cuna y la berraquera que todavía nos asombra, pa.",
    sticker: "/chibis/sticker-puente-juanambu.webp",
    accentBg: "bg-[#FFF8E6]",
  },
  {
    id: 2,
    badge: "Escuela de Vida",
    date: "Tu Juventud",
    title: "Crecer trabajando, aprender sin rendirse",
    description:
      "Te tocó durísimo desde niño y solo pudiste llegar hasta la primaria por ponerte a trabajar. Pero qué cabeza tan brillante tienes, pa: te volviste un hombre culto, sabio y despierto sin que nadie te regalara nada.",
    quote: "Con esa chaqueta de cuero marrón de tu foto joven ya pintabas para crack.",
    sticker: "/chibis/chibi-papa-joven-chaqueta.webp",
    accentBg: "bg-[#EBF8F0]",
  },
  {
    id: 3,
    badge: "Equipo de Dos",
    date: "Contigo y con Mamá",
    title: "Un amor bonito con mi mamá Maricel",
    description:
      "Junto a mi mamá Maricel armaste un hogar de verdad. Verlos reír en un paseo al río, gozarse el carnaval en la calle o simplemente compartir un tinto en la casa nos enseñó a nosotros qué es quererse bonito.",
    quote: "Contigo y con mi mamá aprendimos lo que es cuidarse las espaldas siempre.",
    sticker: "/chibis/chibi-papa-y-mama-abrazo.webp",
    accentBg: "bg-[#FFF0F3]",
  },
  {
    id: 4,
    badge: "Tu Ejemplo",
    date: "Papá y Mejor Amigo",
    title: "Crianza a punta de cariño, humildad y verdad",
    description:
      "Con la Sara y conmigo has sido papá, amigo y alcahueta de los buenos. Nos has consentido muchísimo y nos dejaste grabada tu regla de oro: nunca creerse más que nadie, ni menos que nadie, porque todos somos iguales.",
    quote: "Más que mi papá, eres mi parcero de vida y mi héroe favorito.",
    sticker: "/chibis/chibi-papa-e-hijo-abrazo.webp",
    accentBg: "bg-[#FFF5CC]",
  },
  {
    id: 5,
    badge: "Finca y Manada",
    date: "Nuestro Hogar en Chachagüí",
    title: "Cafetales verdes y nuestros cuatro peluditos",
    description:
      "Hoy vivimos felices en Chachagüí trabajando la finca con ganas y rodeados de nuestra manada: el Rafa blanquito de orejas monas, la Luna negra con café, el viejo Blue y mi hijita Aurora, recordando también con cariño a Toby y a Gary.",
    quote: "En la finca contigo hasta el tinto de las seis de la mañana sabe a gloria.",
    sticker: "/chibis/chibi-papa-con-rafa-y-luna.webp",
    accentBg: "bg-[#EBF8F0]",
  },
  {
    id: 6,
    badge: "Metas Cumplidas",
    date: "2019 a 2026",
    title: "Tu sudor convertido en nuestros grados",
    description:
      "Acompañaste a Sara en su primaria, en sus 15 años y en su grado de bachiller, y celebraste conmigo en Juanambú cuando me gradué de Ingeniero de Sistemas de la Universidad Mariana con toda la familia y la abuelita Evelia ahí.",
    quote: "Cuando me alzaste en brazos en mi fiesta de grado casi me sacas las lágrimas, viejo.",
    sticker: "/chibis/chibi-papa-e-hijo-grado.webp",
    accentBg: "bg-[#EAF6FB]",
  },
  {
    id: 7,
    badge: "Los 50 y el Mar",
    date: "Dic 2025 y Ene 2026",
    title: "Medio siglo en casa y paseo a Atacames",
    description:
      "En diciembre apagamos contigo las velitas de tus 50 años con torta de fresas y globos, y en enero arrancamos todos para Atacames a reírnos frente a las olas del mar, las piscinas y los miradores.",
    quote: "Verte feliz frente al océano fue de los mejores regalos para nosotros.",
    sticker: "/chibis/chibi-familia-viaje-playa.webp",
    accentBg: "bg-[#FFF0F3]",
  },
  {
    id: 8,
    badge: "Hoy Celebramos",
    date: "11 de diciembre de 2026",
    title: "¡Felices 51 años, mi viejo hermoso!",
    description:
      "Hoy celebramos tus 51 años pidiéndole a Dios y al universo que te tengan sanito, contento y cerquita de nosotros por muchísimos años más. ¡Todo lo mejor para ti siempre, papá!",
    quote: "Que nos dures toda la vida, pa. Te amamos demasiado.",
    sticker: "/chibis/chibi-papa-cumpleanos-51.webp",
    accentBg: "bg-[#FFF5CC]",
  },
];
