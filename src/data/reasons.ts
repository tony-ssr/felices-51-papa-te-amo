export type ReasonCategory =
  | "Tu Ejemplo y Valores"
  | "Tu Lucha y Trabajo"
  | "Nuestro Hogar"
  | "Campo y Raíces"
  | "Tu Amor de Papá";

export interface LoveReason {
  id: number;
  category: ReasonCategory;
  emoji: string;
  text: string;
}

export const REASON_CATEGORIES: ("Todas" | ReasonCategory)[] = [
  "Todas",
  "Tu Ejemplo y Valores",
  "Tu Lucha y Trabajo",
  "Nuestro Hogar",
  "Campo y Raíces",
  "Tu Amor de Papá",
];

export const REASONS: LoveReason[] = [
  {
    id: 1,
    category: "Tu Ejemplo y Valores",
    emoji: "🧭",
    text: "Porque me enseñaste desde niño que la rectitud no se negocia y que hacer lo correcto vale más que cualquier aplauso.",
  },
  {
    id: 2,
    category: "Tu Ejemplo y Valores",
    emoji: "🤝",
    text: "Porque jamás te crees más que nadie ni menos que nadie. Tratas con el mismo respeto al que tiene mucho y al que apenas va empezando.",
  },
  {
    id: 3,
    category: "Tu Ejemplo y Valores",
    emoji: "💬",
    text: "Porque siempre dices la verdad de frente, sin adornos raros, pero con una nobleza que desarma a cualquiera.",
  },
  {
    id: 4,
    category: "Tu Ejemplo y Valores",
    emoji: "📚",
    text: "Porque aunque solo pudiste estudiar hasta la primaria, tienes una sabiduría de vida y una cultura general que ningún cartón puede inventar.",
  },
  {
    id: 5,
    category: "Tu Ejemplo y Valores",
    emoji: "🌱",
    text: "Porque tu humildad se nota en cada saludo, en cómo agradeces un tinto y en la paz con la que caminas por la vida.",
  },
  {
    id: 6,
    category: "Tu Ejemplo y Valores",
    emoji: "⚖️",
    text: "Porque eres un hombre justo que escucha antes de juzgar y siempre busca el lado bueno de la gente.",
  },
  {
    id: 7,
    category: "Tu Ejemplo y Valores",
    emoji: "✨",
    text: "Porque tu carisma natural alegra cualquier reunión familiar y hace que todo el mundo se sienta bienvenido.",
  },
  {
    id: 8,
    category: "Tu Ejemplo y Valores",
    emoji: "🕊️",
    text: "Porque me enseñaste que la honradez te deja dormir tranquilo todas las noches, aunque el día haya sido pesado.",
  },
  {
    id: 9,
    category: "Tu Ejemplo y Valores",
    emoji: "🧠",
    text: "Porque siempre tienes una respuesta sensata, un consejo oportuno y una manera clara de ver salida cuando todo parece enredado.",
  },
  {
    id: 10,
    category: "Tu Ejemplo y Valores",
    emoji: "💛",
    text: "Porque si algún día llego a ser al menos la mitad del hombre que tú eres, ya me puedo sentir orgulloso de mi vida.",
  },
  {
    id: 11,
    category: "Tu Lucha y Trabajo",
    emoji: "☕",
    text: "Porque empezaste a trabajar desde muy pequeño, cuando otros apenas jugaban, y nunca dejaste que esa dureza te quitara la ternura.",
  },
  {
    id: 12,
    category: "Tu Lucha y Trabajo",
    emoji: "💪",
    text: "Porque te levantas antes de que aclare el día y no le tienes miedo al sol, a la lluvia ni a las jornadas largas en el campo.",
  },
  {
    id: 13,
    category: "Tu Lucha y Trabajo",
    emoji: "🛠️",
    text: "Porque incluso cuando te enfermas o el cuerpo te pide descanso, te la sigues guerreando para que en la casa no nos falte lo mejor.",
  },
  {
    id: 14,
    category: "Tu Lucha y Trabajo",
    emoji: "🌾",
    text: "Porque tus manos cuentan la historia de un hombre honesto que se ha ganado cada peso con sudor limpio.",
  },
  {
    id: 15,
    category: "Tu Lucha y Trabajo",
    emoji: "🎓",
    text: "Porque tu esfuerzo y tus madrugadas hicieron posible que Sara terminara el colegio y que yo recibiera mi título de Ingeniero de Sistemas.",
  },
  {
    id: 16,
    category: "Tu Lucha y Trabajo",
    emoji: "🚜",
    text: "Porque te he visto descansar apenas unos minutos en una carretilla con un pocillo en la mano, y enseguida volver al trabajo con la mejor cara.",
  },
  {
    id: 17,
    category: "Tu Lucha y Trabajo",
    emoji: "🔥",
    text: "Porque me demostraste que las dificultades de la infancia no definen el tamaño del corazón de un hombre.",
  },
  {
    id: 18,
    category: "Tu Lucha y Trabajo",
    emoji: "🏔️",
    text: "Porque ante cualquier problema económico o familiar pones el pecho primero para que nosotros caminemos más tranquilos.",
  },
  {
    id: 19,
    category: "Tu Lucha y Trabajo",
    emoji: "🔧",
    text: "Porque sabes resolver de todo en la finca y en la casa, con ingenio, paciencia y sin quejarte.",
  },
  {
    id: 20,
    category: "Tu Lucha y Trabajo",
    emoji: "🏆",
    text: "Porque cada logro mío lleva tu nombre por dentro, aunque tú nunca pidas crédito por nada.",
  },
  {
    id: 21,
    category: "Nuestro Hogar",
    emoji: "🏡",
    text: "Porque nunca, ni en los momentos más apretados, nos has dejado solos a mi mamá, a Sara, a mi abuelita Evelia o a mí.",
  },
  {
    id: 22,
    category: "Nuestro Hogar",
    emoji: "💕",
    text: "Porque amas y cuidas a mi mamá Maricel con respeto, complicidad y cariño en lo cotidiano, desde un paseo al río hasta un abrazo en la cocina.",
  },
  {
    id: 23,
    category: "Nuestro Hogar",
    emoji: "🎀",
    text: "Porque con Sara eres el papá más protector, orgulloso y alcahueta en el mejor sentido, acompañándola desde su primaria hasta sus 15 años y su grado.",
  },
  {
    id: 24,
    category: "Nuestro Hogar",
    emoji: "👵",
    text: "Porque cuidas y visitas a mi abuelita Evelia con un amor de hijo que da gusto ver, ayudándole en su finca y haciéndola reír.",
  },
  {
    id: 25,
    category: "Nuestro Hogar",
    emoji: "🍖",
    text: "Porque los asados que haces en el corredor huelen a domingo feliz y a familia reunida.",
  },
  {
    id: 26,
    category: "Nuestro Hogar",
    emoji: "🐾",
    text: "Porque tienes un corazón enorme hasta con nuestros peluditos: consientes a Rafa, cuidas a Luna, dejas dormir a Blue sobre tu pecho y recibiste con cariño a Aurora.",
  },
  {
    id: 27,
    category: "Nuestro Hogar",
    emoji: "🕯️",
    text: "Porque en las noches de velitas, en Navidad o en cualquier fecha especial, tu presencia es lo que hace que la casa se sienta completa.",
  },
  {
    id: 28,
    category: "Nuestro Hogar",
    emoji: "🌊",
    text: "Porque disfrutamos contigo hasta los paseos en familia, como ese viaje hermoso a Atacames viéndote reír frente al mar y en las piscinas.",
  },
  {
    id: 29,
    category: "Nuestro Hogar",
    emoji: "📸",
    text: "Porque siempre te prestas para nuestras selfies locas, con gafas, con gorra o haciendo el pulgar arriba para el recuerdo.",
  },
  {
    id: 30,
    category: "Nuestro Hogar",
    emoji: "🛡️",
    text: "Porque eres el lugar seguro al que todos volvemos cuando el mundo afuera se pone difícil.",
  },
  {
    id: 31,
    category: "Campo y Raíces",
    emoji: "🌄",
    text: "Porque llevas en la sangre el orgullo limpio de haber nacido en Juanambú, Buesaco, entre cañones verdes y gente buena.",
  },
  {
    id: 32,
    category: "Campo y Raíces",
    emoji: "🌿",
    text: "Porque me enseñaste a amar la tierra, los cafetales de Chachagüí, los ríos cristalinos y el aire puro de nuestras montañas nariñenses.",
  },
  {
    id: 33,
    category: "Campo y Raíces",
    emoji: "☕",
    text: "Porque un café caliente contigo sabe distinto, como si en cada sorbo viniera una conversación que te arregla el día.",
  },
  {
    id: 34,
    category: "Campo y Raíces",
    emoji: "🦜",
    text: "Porque respetas a los animales, a las plantas y al agua de los nacederos como parte sagrada de nuestra vida en el campo.",
  },
  {
    id: 35,
    category: "Campo y Raíces",
    emoji: "🎭",
    text: "Porque sabes celebrar nuestras tradiciones, desde el Carnaval de Negros y Blancos con mamá hasta un plato típico compartido en vereda.",
  },
  {
    id: 36,
    category: "Campo y Raíces",
    emoji: "🥾",
    text: "Porque tus botas llenas de tierra del cafetal valen más que cualquier zapato lujoso, porque representan trabajo digno y amor por los tuyos.",
  },
  {
    id: 37,
    category: "Campo y Raíces",
    emoji: "🌉",
    text: "Porque como el Puente de Juanambú, tú has sido el puente firme que nos ha permitido cruzar etapas difíciles sin caernos.",
  },
  {
    id: 38,
    category: "Campo y Raíces",
    emoji: "🌻",
    text: "Porque disfrutas de las cosas sencillas: ver crecer una mata de café, escuchar cantar los pájaros temprano o caminar por el prado.",
  },
  {
    id: 39,
    category: "Campo y Raíces",
    emoji: "🎶",
    text: "Porque tu gusto por la buena música y esas canciones que llegan al alma me conectan contigo cada vez que las escucho.",
  },
  {
    id: 40,
    category: "Campo y Raíces",
    emoji: "🌅",
    text: "Porque ver un atardecer en el campo contigo y con mamá en la montaña es de los recuerdos más serenos que guardo.",
  },
  {
    id: 41,
    category: "Tu Amor de Papá",
    emoji: "🫂",
    text: "Porque más que mi papá, has sido mi mejor amigo, mi confidente y el hombre en quien más confío en esta tierra.",
  },
  {
    id: 42,
    category: "Tu Amor de Papá",
    emoji: "🎁",
    text: "Porque me has consentido mucho y siempre te las ingenias para darme gusto en todo lo que está a tu alcance.",
  },
  {
    id: 43,
    category: "Tu Amor de Papá",
    emoji: "❤️",
    text: "Porque me das amor no solo con cosas materiales, sino cuidando mi mente, mis sentimientos y mi paz cuando algo me pesa.",
  },
  {
    id: 44,
    category: "Tu Amor de Papá",
    emoji: "🙌",
    text: "Porque el día de mi fiesta de grado en Juanambú me alzaste en tus brazos como cuando era niño, con una felicidad que nunca olvidaré.",
  },
  {
    id: 45,
    category: "Tu Amor de Papá",
    emoji: "🦸",
    text: "Porque eres mi héroe de carne y hueso, sin capa de película, pero con un corazón capaz de todo por su familia.",
  },
  {
    id: 46,
    category: "Tu Amor de Papá",
    emoji: "😌",
    text: "Porque incluso cuando me equivoco o no me porto de la mejor manera, me corriges con sabiduría y nunca me sueltas la mano.",
  },
  {
    id: 47,
    category: "Tu Amor de Papá",
    emoji: "🌟",
    text: "Porque conocer la historia tan dura que viviste y ver en lo que te convertiste hace que te admire el doble cada día.",
  },
  {
    id: 48,
    category: "Tu Amor de Papá",
    emoji: "🥳",
    text: "Porque cumplir 51 años contigo a nuestro lado es el regalo más grande que Dios y la vida le han dado a nuestra casa.",
  },
  {
    id: 49,
    category: "Tu Amor de Papá",
    emoji: "🙏",
    text: "Porque le pido todos los días a Dios y al universo que te cuiden, te den salud y no me te separen de nuestro lado jamás.",
  },
  {
    id: 50,
    category: "Tu Amor de Papá",
    emoji: "🎂",
    text: "Porque eres Antony Nativel Salcedo Chávez, el hombre más maravilloso del mundo y el orgullo más grande que tengo como hijo.",
  },
];
