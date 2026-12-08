export interface VideoItem {
  id: string;
  title: string;
  era: string;
  durationLabel: string;
  src: string;
  poster: string;
  people: string;
  description: string;
  highlightNote: string;
}

export const VIDEOS: VideoItem[] = [
  {
    id: "video-finca-chachagui",
    title: "Trabajando en la finca con Rafita y Gary",
    era: "Finca en Chachagüí",
    durationLabel: "1:20",
    src: "/videos/01-finca-chachagui-rafa-y-gary.mp4",
    poster: "/videos/poster-01-finca.webp",
    people: "Tú (pa), mi mamá Maricel, Rafita y Gary",
    description:
      "Un día normalito de camello en nuestra finca en Chachagüí. Mientras tú y mi mamá arreglan el patio entre las matas de plátano, nos regalaron este video hermoso de mi hermanito Rafa jugando sin parar con Gary, nuestro gatico amarillo loco al que siempre llevamos en el corazón.",
    highlightNote: "Recuerdo de nuestra finca con Rafita y Gary",
  },
  {
    id: "video-cumple-50",
    title: "Tu fiesta de los 50 años el año pasado",
    era: "11 de diciembre de 2025",
    durationLabel: "0:13",
    src: "/videos/02-cumpleanos-50-de-papa.mp4",
    poster: "/videos/poster-02-cumpleanos-50.webp",
    people: "Tú con tu buzo verde y todos nosotros rodeándote",
    description:
      "El momento exacto en que partías la torta de fresas por tu medio siglo de vida. Verte así de contento en la mesa, rodeado de tus globos y de quienes te amamos con el alma, es algo que le pido a Dios repetir mil cumpleaños más.",
    highlightNote: "Medio siglo de tu vida celebrado con amor",
  },
  {
    id: "video-dia-padre-2020",
    title: "El video que te hice en 2020 del Día del Padre",
    era: "Junio de 2020",
    durationLabel: "2:14",
    src: "/videos/03-homenaje-dia-del-padre-2020.mp4",
    poster: "/videos/poster-03-dia-del-padre.webp",
    people: "Tú, mi mamá, la Sara y yo",
    description:
      "Este video lo armé hace unos años con nuestras fotos en la montaña, en el jardín y en la casa para decirte feliz Día del Padre. Hoy que ya han pasado seis años desde ese detalle, te lo vuelvo a poner aquí porque todo lo que decía sigue igual de vivo.",
    highlightNote: "Un recuerdo de 2020 guardado para siempre",
  },
];
