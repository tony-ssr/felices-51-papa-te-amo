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
    badge: "Las Raíces",
    date: "11 de diciembre de 1975",
    title: "Nace un luchador en Juanambú, Buesaco",
    description:
      "En el corregimiento de Juanambú, entre las montañas de Buesaco y el murmullo del cañón, llegaste al mundo como hijo de nuestra querida abuelita Evelia. Desde entonces traías esa fuerza noble de la gente de nuestra tierra.",
    quote: "Juanambú te vio nacer y te dio la firmeza de sus montañas.",
    sticker: "/chibis/sticker-puente-juanambu.svg",
    accentBg: "bg-[#FFF8E6]",
  },
  {
    id: 2,
    badge: "Juventud y Escuela de Vida",
    date: "Infancia y Juventud",
    title: "Crecer trabajando, aprender sin rendirse",
    description:
      "Tu niñez no fue fácil y solo pudiste estudiar hasta la primaria porque te tocó trabajar desde muy pequeño. Pero la vida te dio otra universidad: te volviste un hombre sabio, culto, inteligente y respetuoso con todo el mundo.",
    quote: "No te hizo falta un cartón para ser el hombre más sabio que conozco.",
    sticker: "/chibis/chibi-papa-joven-chaqueta.webp",
    accentBg: "bg-[#EBF8F0]",
  },
  {
    id: 3,
    badge: "Amor de Verdad",
    date: "Nuestro Hogar",
    title: "Uniendo caminos con mamá Maricel",
    description:
      "Junto a mi mamá Maricel Rodríguez Gómez construiste un hogar lleno de respeto y cariño real. En cada paseo, en los carnavales, en la finca o tomando un café juntos, siempre nos mostraron lo que significa acompañarse en serio.",
    quote: "Contigo y con mamá aprendimos lo que es cuidar la familia todos los días.",
    sticker: "/chibis/chibi-papa-y-mama-cafe.webp",
    accentBg: "bg-[#FFF0F3]",
  },
  {
    id: 4,
    badge: "Tu Mayor Ejemplo",
    date: "Ser Padre y Amigo",
    title: "Crianza con amor, rectitud y humildad",
    description:
      "Con mi hermana Sara Sofía y conmigo has sido papá, maestro y amigo. Nos consentiste cuando pudiste, nos cuidaste el corazón y nos grabaste una regla de oro: nunca creernos más ni menos que nadie.",
    quote: "Para ti todos somos iguales, y esa lección me acompaña a donde voy.",
    sticker: "/chibis/chibi-papa-e-hijo-abrazo.webp",
    accentBg: "bg-[#FFF5CC]",
  },
  {
    id: 5,
    badge: "Tierra y Peluditos",
    date: "La Finca en Chachagüí",
    title: "Cafetales, trabajo honesto y nuestra manada",
    description:
      "Hoy la vida nos tiene rodeados de verde en Chachagüí, trabajando la tierra con ganas y compartiendo la casa con Rafa (el blanco de orejas monas), Luna, el viejo Blue y la pequeña Aurora, recordando también con amor a Toby y a Gary.",
    quote: "En la finca contigo hasta el café de la mañana sabe a hogar.",
    sticker: "/chibis/chibi-mascotas-familia.webp",
    accentBg: "bg-[#EBF8F0]",
  },
  {
    id: 6,
    badge: "Cosecha de Orgullo",
    date: "2019 a 2026",
    title: "Tus madrugadas convertidas en nuestros grados",
    description:
      "Viste graduarse a Sara Sofía de primaria y de bachillerato, celebraste sus 15 años, y el día que me gradué como Ingeniero de Sistemas de la Universidad Mariana festejamos en Juanambú con el diploma y la abuelita Evelia presente.",
    quote: "Ese abrazo alzándome en mi fiesta de grado fue el triunfo de tu esfuerzo.",
    sticker: "/chibis/chibi-papa-e-hijo-grado.webp",
    accentBg: "bg-[#EAF6FB]",
  },
  {
    id: 7,
    badge: "Medio Siglo y Viajes",
    date: "Dic 2025 - Ene 2026",
    title: "Tus 50 años y las olas de Atacames",
    description:
      "En diciembre celebramos tus 50 años con torta de fresas y globos, y en enero salimos juntos a conocer el mar en Atacames, riéndonos en los miradores, las piscinas y frente a la playa todos en familia.",
    quote: "Verte feliz frente al mar me llenó el alma.",
    sticker: "/chibis/sticker-torta-51-globos.webp",
    accentBg: "bg-[#FFF0F3]",
  },
  {
    id: 8,
    badge: "Hoy Celebramos",
    date: "11 de diciembre de 2026",
    title: "¡Felices 51 años, mi viejo lindo!",
    description:
      "Hoy celebramos tus 51 años agradeciendo a la vida por tenerte sano, fuerte y rodeado del amor de tu esposa, tus hijos, tu mamá, tus abuelos y tus peluditos. Este regalo digital es apenas un pedacito de todo lo que siento por ti.",
    quote: "Que Dios y el universo te tengan a nuestro lado muchos años más.",
    sticker: "/chibis/chibi-papa-cumpleanos-51.webp",
    accentBg: "bg-[#FFF5CC]",
  },
];
