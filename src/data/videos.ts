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
    title: "En la finca de Chachagüí con Rafita y Gary",
    era: "Finca familiar en Chachagüí",
    durationLabel: "1:20",
    src: "/videos/01-finca-chachagui-rafa-y-gary.mp4",
    poster: "/videos/poster-01-finca.webp",
    people: "Papá Antony Nativel, mamá Maricel, Rafita y Gary",
    description:
      "Un día de trabajo en nuestra finca en Chachagüí. Mientras tú y mi mamá organizan el patio entre las matas de plátano, nos dejaron este tesoro de Rafita jugando sin parar con Gary, nuestro gatico amarillo loco que creció junto a él y al que siempre recordamos con mucho cariño.",
    highlightNote: "Recuerdo vivo de nuestra finca y de Gary junto a Rafita",
  },
  {
    id: "video-cumple-50",
    title: "Celebrando tus 50 años de vida",
    era: "11 de diciembre de 2025",
    durationLabel: "0:13",
    src: "/videos/02-cumpleanos-50-de-papa.mp4",
    poster: "/videos/poster-02-cumpleanos-50.webp",
    people: "Papá Antony Nativel y toda la familia en casa",
    description:
      "El instante en que partiste la torta de fresas por tu medio siglo de vida. Verte sonreír rodeado de globos y de quienes más te amamos es una alegría que le pido a Dios y al universo que nos regalen por muchísimos años más.",
    highlightNote: "Tu medio siglo celebrado en nuestro hogar",
  },
  {
    id: "video-dia-padre-2020",
    title: "Homenaje del Día del Padre (2020)",
    era: "Junio de 2020",
    durationLabel: "2:14",
    src: "/videos/03-homenaje-dia-del-padre-2020.mp4",
    poster: "/videos/poster-03-dia-del-padre.webp",
    people: "Papá, mamá Maricel, Sara Sofía y Antony Stiven",
    description:
      "Un video que te armé hace unos años con fotos nuestras en la montaña, en el jardín y en la casa, junto con palabras que en ese entonces ya intentaban explicarte lo agradecido que estoy de ser tu hijo.",
    highlightNote: "Un detalle de 2020 que hoy cobra todavía más sentido",
  },
];
