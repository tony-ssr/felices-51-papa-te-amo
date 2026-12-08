export interface StickerItem {
  id: string;
  name: string;
  src: string;
  role: string;
  phrases: string[];
}

export const STICKERS: Record<string, StickerItem> = {
  papaCafetero: {
    id: "papaCafetero",
    name: "Papá Cafetero",
    src: "/chibis/chibi-papa-cafetero.webp",
    role: "Papá Antony",
    phrases: [
      "¡Un buen tinto nariñense para arrancar el día con ánimos!",
      "Con trabajo honesto y buena cara todo sale adelante, mijo.",
      "Qué orgullo ver a mi familia reunida hoy.",
    ],
  },
  papaSuperheroe: {
    id: "papaSuperheroe",
    name: "Papá Mi Héroe",
    src: "/chibis/chibi-papa-superheroe.webp",
    role: "Papá Héroe",
    phrases: [
      "Por ustedes me la guerreo las veces que haga falta.",
      "No necesito capa, teniendo a mi familia ya lo tengo todo.",
      "¡Siempre firme para cuidar este hogar!",
    ],
  },
  papaJoven: {
    id: "papaJoven",
    name: "Papá en su Juventud",
    src: "/chibis/chibi-papa-joven-chaqueta.webp",
    role: "Recuerdo de Juventud",
    phrases: [
      "¡Qué pinta la de esa chaqueta de cuero marrón!",
      "Desde joven aprendí que el respeto abre todas las puertas.",
      "Los años pasan, pero las ganas de luchar siguen intactas.",
    ],
  },
  papaSombrero: {
    id: "papaSombrero",
    name: "Papá con Canasto de Café",
    src: "/chibis/chibi-papa-sombrero-cafe.webp",
    role: "Papá en Cosecha",
    phrases: [
      "Mira qué maduros y rojitos salieron estos granos de café.",
      "En el campo se aprende a agradecer hasta la lluvia.",
      "De Juanambú para el mundo, ¡viva nuestra tierra!",
    ],
  },
  papaFinca: {
    id: "papaFinca",
    name: "Papá en el Cafetal",
    src: "/chibis/chibi-papa-trabajador-finca.webp",
    role: "Papá en Chachagüí",
    phrases: [
      "Cuidando las matas de café aquí en nuestra finca de Chachagüí.",
      "Cuando una planta se cuida con cariño, florece bonito.",
      "¡Venga y nos tomamos un cafecito recién colado!",
    ],
  },
  papaCumple51: {
    id: "papaCumple51",
    name: "Papá Feliz Cumpleaños 51",
    src: "/chibis/chibi-papa-cumpleanos-51.webp",
    role: "El Cumpleañero",
    phrases: [
      "¡51 años bien vividos y rodeado de puro amor!",
      "Gracias por este regalo tan bonito, hijo.",
      "¡A partir torta de fresas y celebrar juntos!",
    ],
  },
  papaMusica: {
    id: "papaMusica",
    name: "Papá con Guitarra",
    src: "/chibis/chibi-papa-musica.webp",
    role: "Papá Melómano",
    phrases: [
      "Súbele un poquito a esa canción que me llega al alma.",
      "¡29 canciones dedicadas! Me vas a hacer llorar de alegría.",
      "La buena música acompaña los mejores recuerdos.",
    ],
  },
  papaMamaCafe: {
    id: "papaMamaCafe",
    name: "Papá y Mamá Maricel",
    src: "/chibis/chibi-papa-y-mama-cafe.webp",
    role: "Papá y Mamá",
    phrases: [
      "Maricel: Feliz cumpleaños, mi amor, gracias por caminar siempre conmigo.",
      "Papá: Un tinto compartido contigo sabe mil veces mejor, Maricel.",
      "Juntos en las buenas, en las duras y en cada aventura.",
    ],
  },
  mamaYSara: {
    id: "mamaYSara",
    name: "Mamá y Sara Sofía",
    src: "/chibis/chibi-mama-y-sara-saludando.webp",
    role: "Mamá y Hermana",
    phrases: [
      "Maricel: ¡Te amamos muchísimo, Antony! Eres el pilar de nuestra casa.",
      "Sara: ¡Papi lindo, feliz cumpleaños 51! Gracias por consentirme siempre.",
      "¡Un abrazo gigante de tus dos mujeres favoritas!",
    ],
  },
  papaSaraAbrazo: {
    id: "papaSaraAbrazo",
    name: "Papá y Sara Abrazados",
    src: "/chibis/chibi-papa-y-sara-abrazo.webp",
    role: "Sara Sofía",
    phrases: [
      "Sara: ¡Papi, eres el mejor papá del planeta y mi lugar seguro!",
      "Papá: Mi niña linda, siempre voy a estar aquí para ti.",
      "¡Los abrazos de papá recargan toda la energía!",
    ],
  },
  papaSaraOrgullo: {
    id: "papaSaraOrgullo",
    name: "Grado de Sara Sofía",
    src: "/chibis/chibi-papa-y-sara-orgullo.webp",
    role: "Orgullo de Papá y Sara",
    phrases: [
      "Sara: ¡Gracias por acompañarme en mi grado de bachiller, papi!",
      "Papá: ¡Verte cumplir tus metas me llena el pecho de orgullo!",
      "¡A seguir soñando en grande, hija!",
    ],
  },
  papaHijoAbrazo: {
    id: "papaHijoAbrazo",
    name: "Papá y Antony Stiven",
    src: "/chibis/chibi-papa-e-hijo-abrazo.webp",
    role: "Antony Stiven (Hijo)",
    phrases: [
      "¡Te amo mucho, papá! Más que mi padre eres mi mejor amigo y mi héroe.",
      "Gracias por enseñarme a ser recto, sincero y humilde.",
      "¡Felices 51 años al hombre que más admiro en el mundo!",
    ],
  },
  papaHijoGrado: {
    id: "papaHijoGrado",
    name: "Grado de Ingeniero",
    src: "/chibis/chibi-papa-e-hijo-grado.webp",
    role: "Antony Stiven Graduado",
    phrases: [
      "¡Este título de Ingeniero de Sistemas es tanto tuyo como mío, papá!",
      "Nunca olvidaré cómo me alzaste en brazos en mi fiesta en Juanambú.",
      "Todo tu sacrificio en el campo dio frutos, viejo lindo.",
    ],
  },
  papaHijoCafe: {
    id: "papaHijoCafe",
    name: "Café entre Padre e Hijo",
    src: "/chibis/chibi-papa-e-hijo-cafe.webp",
    role: "Charla de Tinto",
    phrases: [
      "Antony: ¿Nos tomamos otro tintico y me cuentas una historia de Juanambú?",
      "Tus consejos valen oro, papá. Siempre me devuelven la calma.",
      "De hombre a hombre: gracias por guiarme con tanto amor.",
    ],
  },
  hijoAntony: {
    id: "hijoAntony",
    name: "Antony Stiven Saludando",
    src: "/chibis/chibi-hijo-antony-saludando.svg",
    role: "Tu Hijo Mayor",
    phrases: [
      "¡Hola papá! Hice esta página pensada en ti con todo mi corazón.",
      "Cada foto, cada canción y cada palabra aquí son para celebrar tus 51 años.",
      "¡Me siento el hijo más afortunado del mundo por tenerte!",
    ],
  },
  familiaCelebracion: {
    id: "familiaCelebracion",
    name: "Nuestra Familia Unida",
    src: "/chibis/chibi-familia-celebracion.webp",
    role: "Los Cuatro Juntos",
    phrases: [
      "¡Felices 51 años al corazón de nuestra familia!",
      "Antony, Maricel, Sara y Antony Stiven: un solo equipo para toda la vida.",
      "¡Que vengan muchos cumpleaños más celebrando así de unidos!",
    ],
  },
  abuelaEvelia: {
    id: "abuelaEvelia",
    name: "Abuelita Evelia",
    src: "/chibis/chibi-abuela-evelia.svg",
    role: "Mamá de Papá",
    phrases: [
      "Abuelita Evelia: ¡Dios te bendiga, mijo! Qué orgullo el buen hombre que eres.",
      "Aquí en el campo te esperamos siempre con cariño y comida rica.",
      "¡Feliz cumpleaños 51, hijo querido!",
    ],
  },
  mascotasFamilia: {
    id: "mascotasFamilia",
    name: "Rafa, Luna, Blue y Aurora",
    src: "/chibis/chibi-mascotas-familia.webp",
    role: "Nuestra Manada",
    phrases: [
      "Rafa (blanco orejas monas): ¡Guau! ¡Soy tu hermano peludo consentido, feliz cumple papá!",
      "Luna (negra y cafecita): ¡Menos mal me autoadopté en esta casa tan bonita!",
      "Blue (gato amarillo): ¡Miau! Hoy me vuelvo a dormir sobre tu pecho todo el día.",
      "Aurora (gatita bebé): ¡Miau chiquito! Yo también quiero torta de cumpleaños.",
    ],
  },
  rafaBlanco: {
    id: "rafaBlanco",
    name: "Rafa (Mi Tito)",
    src: "/chibis/chibi-rafa-blanco-orejas-monas.svg",
    role: "Hermanito Peludo",
    phrases: [
      "¡Guau guau! ¡Aquí está Rafa el blanquito de orejas monas deseándote feliz cumpleaños!",
      "¿Salimos a correr por el pasto de la finca en Chachagüí?",
      "¡Te quiero mucho, papá! Gracias por acariciarme el lomo.",
    ],
  },
  lunaPerrita: {
    id: "lunaPerrita",
    name: "Luna",
    src: "/chibis/chibi-luna-perrita.svg",
    role: "Perrita Autoadoptada",
    phrases: [
      "¡Guau! Elegí esta casa porque sabía que aquí había gente de buen corazón.",
      "¡Feliz cumpleaños 51! Prometo cuidar la finca con Rafa.",
      "¡Colita feliz para el mejor papá del mundo!",
    ],
  },
  blueYAurora: {
    id: "blueYAurora",
    name: "Blue y Aurora",
    src: "/chibis/chibi-blue-y-aurora-gatitos.svg",
    role: "Los Gaticos de la Casa",
    phrases: [
      "Blue: ¡Prrr! Nadie me consiente las siestas mejor que tú y mamá Maricel.",
      "Aurora: ¡Miau! Llegué chiquita a llenar la casa de más ronroneos.",
      "¡Doble dosis de ronroneos para tus 51 años!",
    ],
  },
  ramaCafeColibri: {
    id: "ramaCafeColibri",
    name: "Colibrí y Rama de Café",
    src: "/chibis/sticker-rama-cafe-colibri.webp",
    role: "Flora y Fauna Nariñense",
    phrases: [
      "Hasta los colibríes bailan hoy entre las flores blancas del cafeto.",
      "¡El mejor café de Colombia crece donde hay manos trabajadoras!",
      "Que la vida te siga regalando cosechas llenas de alegría.",
    ],
  },
  solMontanas: {
    id: "solMontanas",
    name: "Sol sobre Nariño",
    src: "/chibis/sticker-sol-montanas-narino.webp",
    role: "Amanecer Andino",
    phrases: [
      "El sol sale hoy con más fuerza sobre Buesaco, Juanambú y Chachagüí.",
      "¡Buenos días al mejor padre del sur de Colombia!",
      "Nuestras montañas verdes celebran contigo tus 51 años.",
    ],
  },
  tazaSombrero: {
    id: "tazaSombrero",
    name: "Tacita de Café con Sombrero",
    src: "/chibis/sticker-taza-cafe-sombrero.webp",
    role: "Tinto de Finca",
    phrases: [
      "¿Un tintico bien caliente para acompañar la música?",
      "Hecho con granos de nuestra tierra y muchísimo cariño.",
      "¡Salud por tus 51 años, papá!",
    ],
  },
  torta51: {
    id: "torta51",
    name: "Torta de 51 Años",
    src: "/chibis/sticker-torta-51-globos.webp",
    role: "Fiesta de 51",
    phrases: [
      "¡Pide un deseo grande antes de soplar las velas del 51!",
      "¡Que Dios te regale salud, alegría y vida larga junto a nosotros!",
      "¡Hoy se celebra en grande al rey de la casa!",
    ],
  },
  lagunaCocha: {
    id: "lagunaCocha",
    name: "Laguna de la Cocha",
    src: "/chibis/sticker-laguna-la-cocha.svg",
    role: "El Encano, Nariño",
    phrases: [
      "Tan serena y profunda como el agua de la Laguna de la Cocha es tu sabiduría, papá.",
      "¡Algún día nos damos otro paseo por El Encano y la Isla La Corota!",
      "Nariño tiene tesoros hermosos, y tú eres el nuestro.",
    ],
  },
  santuarioLajas: {
    id: "santuarioLajas",
    name: "Santuario de Las Lajas",
    src: "/chibis/sticker-santuario-las-lajas.svg",
    role: "Ipiales, Nariño",
    phrases: [
      "Que Dios y la Virgen de Las Lajas te bendigan y nos te guarden siempre con salud.",
      "Firme como ese santuario sobre el cañón del Guáitara ha sido tu amor por nosotros.",
      "Una bendición especial para tus 51 años.",
    ],
  },
  puenteJuanambu: {
    id: "puenteJuanambu",
    name: "Puente de Juanambú",
    src: "/chibis/sticker-puente-juanambu.svg",
    role: "Tu Tierra Natal",
    phrases: [
      "Juanambú, tierra valiente que vio crecer a un hombre de oro.",
      "De estas laderas y este río nació tu fuerza para nunca rendirte.",
      "¡Orgullo de Juanambú y de Buesaco, Nariño!",
    ],
  },
  buesacoChachagui: {
    id: "buesacoChachagui",
    name: "Cafetales de Buesaco y Chachagüí",
    src: "/chibis/sticker-buesaco-chachagui-cafetal.svg",
    role: "Tierra Cafetera",
    phrases: [
      "Entre Buesaco donde creciste y Chachagüí donde vivimos hoy late nuestra historia.",
      "Aroma a café recién cogido y mañana limpia de vereda.",
      "¡Feliz cumpleaños al campesino más sabio y noble!",
    ],
  },
  tablonMesas: {
    id: "tablonMesas",
    name: "El Tablón y Las Mesas",
    src: "/chibis/sticker-tablon-mesas-narino.svg",
    role: "Norte de Nariño",
    phrases: [
      "Frailejones, cascadas y aire fresco de El Tablón y Las Mesas.",
      "La belleza del sur nariñense te manda un abrazo gigante.",
      "¡Qué bonita es nuestra tierra cuando se mira contigo!",
    ],
  },
  cuyNarinense: {
    id: "cuyNarinense",
    name: "Cuy Nariñense",
    src: "/chibis/sticker-cuy-narinense.svg",
    role: "Fauna de Nariño",
    phrases: [
      "¡Cui cui! Vengo con mi bufandita andina a desearte felices 51 años.",
      "¡Que hoy no falte buena comida y mucha risa en la mesa!",
      "Un saludo bien nariñense de corazón.",
    ],
  },
  gallinaPollitos: {
    id: "gallinaPollitos",
    name: "Gallina y Pollitos de Finca",
    src: "/chibis/sticker-gallina-pollitos-finca.svg",
    role: "Vida de Finca",
    phrases: [
      "¡Cocorocó! Desde bien temprano anunciamos que hoy cumple años el patrón de la casa.",
      "¡Pío pío! Hasta los pollitos de la finca están de fiesta por tus 51.",
      "Alegría sencilla y bonita de nuestra vida en el campo.",
    ],
  },
  carnavalNarino: {
    id: "carnavalNarino",
    name: "Carnaval de Negros y Blancos",
    src: "/chibis/sticker-carnaval-negros-blancos.svg",
    role: "Tradición Nariñense",
    phrases: [
      "¡Que viva Pasto y Nariño! Hoy celebramos tus 51 con alegría de carnaval.",
      "Como en esas fotos tuyas con mamá en las carrozas del 6 de enero.",
      "¡Serpentinas, música y puro corazón!",
    ],
  },
  floraAndina: {
    id: "floraAndina",
    name: "Orquídea y Flora Andina",
    src: "/chibis/sticker-flora-orquidea-frailejon.svg",
    role: "Naturaleza del Sur",
    phrases: [
      "Una orquídea de montaña para celebrar la nobleza de tu alma.",
      "Nuestros bosques guardan belleza en cada rincón, igual que tus enseñanzas.",
      "¡Florece la alegría en casa hoy, 11 de diciembre!",
    ],
  },
  globos51: {
    id: "globos51",
    name: "Globos 51 Años",
    src: "/chibis/sticker-globos-51-estrella.svg",
    role: "Celebración",
    phrases: [
      "¡51 motivos de sobra para abrazarte fuerte hoy!",
      "Cada año contigo es una bendición enorme para todos.",
      "¡Arriba esos ánimos, cumpleañero!",
    ],
  },
  discoVinilo: {
    id: "discoVinilo",
    name: "Disco Cafetero",
    src: "/chibis/sticker-disco-vinilo-cafe.svg",
    role: "Banda Sonora",
    phrases: [
      "29 canciones elegidas una por una para decirte cuánto te amo.",
      "¡Dale play y disfruta tu regalo musical, papá!",
      "Cada melodía guarda un pedazo de mi gratitud hacia ti.",
    ],
  },
};
