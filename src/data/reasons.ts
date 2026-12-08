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
  { id: 1, category: "Tu Ejemplo y Valores", emoji: "🧭", text: "Porque me enseñaste desde peladito que ir derecho por la vida vale más que cualquier cosa, pa." },
  { id: 2, category: "Tu Ejemplo y Valores", emoji: "🤝", text: "Porque nunca te crees más que nadie ni te achicas frente a nadie. Para ti todo el mundo merece el mismo respeto." },
  { id: 3, category: "Tu Ejemplo y Valores", emoji: "💬", text: "Porque dices las cosas de frente, con sinceridad y con esa calma tuya que siempre pone orden." },
  { id: 4, category: "Tu Ejemplo y Valores", emoji: "📚", text: "Porque aunque solo pudiste hacer la primaria, sabes de la vida más que cualquiera con mil títulos en la pared." },
  { id: 5, category: "Tu Ejemplo y Valores", emoji: "🌱", text: "Porque tu humildad se siente en todo lo que haces, hasta en cómo das las gracias por un tinto caliente." },
  { id: 6, category: "Tu Ejemplo y Valores", emoji: "⚖️", text: "Porque sabes escuchar con paciencia antes de opinar y siempre le encuentras la buena cara a la gente." },
  { id: 7, category: "Tu Ejemplo y Valores", emoji: "✨", text: "Porque tienes un carisma único que alegra cualquier reunión y hace reír hasta al más serio." },
  { id: 8, category: "Tu Ejemplo y Valores", emoji: "🕊️", text: "Porque me demostraste que ser honrado te deja apoyar la cabeza en la almohada tranquilo todas las noches." },
  { id: 9, category: "Tu Ejemplo y Valores", emoji: "🧠", text: "Porque cuando uno llega enredado con un problema, tú con dos palabras nos aterrizas y nos das salida." },
  { id: 10, category: "Tu Ejemplo y Valores", emoji: "💛", text: "Porque mi sueño como hombre es llegar a parecerme aunque sea un poquito a la mitad de lo que eres tú." },
  { id: 11, category: "Tu Lucha y Trabajo", emoji: "☕", text: "Porque empezaste a trabajar siendo apenas un niño y aun así creciste con el corazón más bueno del mundo." },
  { id: 12, category: "Tu Lucha y Trabajo", emoji: "💪", text: "Porque madrugas antes que salga el sol y no te le arrugas ni al aguacero ni al sol picante de la finca." },
  { id: 13, category: "Tu Lucha y Trabajo", emoji: "🛠️", text: "Porque hasta cuando te enfermas y deberías quedarte quieto, te la guerreas para que en la casa estemos bien." },
  { id: 14, category: "Tu Lucha y Trabajo", emoji: "🌾", text: "Porque tus manos muestran la historia bonita de un papá que se ha ganado cada peso con sudor limpio." },
  { id: 15, category: "Tu Lucha y Trabajo", emoji: "🎓", text: "Porque gracias a tus madrugadas hoy la Sara es bachiller y yo pude graduarme de Ingeniero de Sistemas." },
  { id: 16, category: "Tu Lucha y Trabajo", emoji: "🚜", text: "Porque te he visto tomarte un descansito de cinco minutos sentado en una carretilla con tu pocillo y seguir con toda." },
  { id: 17, category: "Tu Lucha y Trabajo", emoji: "🔥", text: "Porque me probaste que tener una infancia difícil no es excusa para no ser un hombre gigante." },
  { id: 18, category: "Tu Lucha y Trabajo", emoji: "🏔️", text: "Porque cuando aprietan las cosas difíciles en la casa, tú siempre pones el pecho primero por nosotros." },
  { id: 19, category: "Tu Lucha y Trabajo", emoji: "🔧", text: "Porque en la finca y en la casa sabes arreglar lo que sea sin poner peros y siempre con buena actitud." },
  { id: 20, category: "Tu Lucha y Trabajo", emoji: "🏆", text: "Porque cada triunfo mío y de mi hermana es en realidad un triunfo tuyo, viejo hermoso." },
  { id: 21, category: "Nuestro Hogar", emoji: "🏡", text: "Porque pase lo que pase, siempre estás ahí firme con mi mamá, con la Sara, con mi abuelita Evelia y conmigo." },
  { id: 22, category: "Nuestro Hogar", emoji: "💕", text: "Porque quieres y cuidas a mi mamá Maricel como se debe, entre risas, abrazos en la cocina y paseos al río." },
  { id: 23, category: "Nuestro Hogar", emoji: "🎀", text: "Porque eres el papá más alcahueta y orgulloso con la Sara, desde su grado de primaria hasta sus 15 años." },
  { id: 24, category: "Nuestro Hogar", emoji: "👵", text: "Porque adoras a mi abuelita Evelia y te desvices por ayudarla en su finca y sacarle una sonrisa." },
  { id: 25, category: "Nuestro Hogar", emoji: "🍖", text: "Porque los asados que haces en el corredor de la casa saben a domingo feliz y a familia unida." },
  { id: 26, category: "Nuestro Hogar", emoji: "🐾", text: "Porque hasta los peluditos te adoran: consientes a Rafa el blanquito, cuidas a Luna, dejas dormir a Blue en tu pecho y recibiste feliz a Aurora." },
  { id: 27, category: "Nuestro Hogar", emoji: "🕯️", text: "Porque en noche de velitas, en Navidad o cualquier domingo, contigo en casa no hace falta nada más." },
  { id: 28, category: "Nuestro Hogar", emoji: "🌊", text: "Porque gozamos muchísimo contigo en los paseos, como ese viaje increíble a Atacames viéndote disfrutar el mar y la piscina." },
  { id: 29, category: "Nuestro Hogar", emoji: "📸", text: "Porque siempre te apuntas a nuestras selfies locas sacando el pulgar arriba con esa sonrisa tuya." },
  { id: 30, category: "Nuestro Hogar", emoji: "🛡️", text: "Porque llegar a la casa y verte ahí es sentir que todo está en paz y bajo control." },
  { id: 31, category: "Campo y Raíces", emoji: "🌄", text: "Porque llevas con orgullo el haber nacido en Juanambú, Buesaco, entre gente verraca y montañas verdes." },
  { id: 32, category: "Campo y Raíces", emoji: "🌿", text: "Porque contigo aprendí a querer el olor a cafetal en Chachagüí, los ríos limpios y la tranquilidad de la vereda." },
  { id: 33, category: "Campo y Raíces", emoji: "☕", text: "Porque sentarme a tomarme un tinto contigo arregla hasta el día más pesado." },
  { id: 34, category: "Campo y Raíces", emoji: "🦜", text: "Porque respetas cada mata de café, los nacederos de agua y cada animalito que anda por la finca." },
  { id: 35, category: "Campo y Raíces", emoji: "🎭", text: "Porque sabes gozarte nuestras fiestas nariñenses, como cuando saliste con mi mamá a ver las carrozas del carnaval." },
  { id: 36, category: "Campo y Raíces", emoji: "🥾", text: "Porque tus botas llenas de tierra del trabajo valen oro puro y me llenan de orgullo cada vez que las veo." },
  { id: 37, category: "Campo y Raíces", emoji: "🌉", text: "Porque eres como el Puente de Juanambú: firme, valiente y capaz de sostenernos en cualquier etapa." },
  { id: 38, category: "Campo y Raíces", emoji: "🌻", text: "Porque disfrutas de las alegrías sencillas: una buena cosecha, un paseo en moto por el campo o el canto de los pájaros." },
  { id: 39, category: "Campo y Raíces", emoji: "🎶", text: "Porque compartimos el gusto por la buena música, de esa que se siente en el pecho y se canta con el alma." },
  { id: 40, category: "Campo y Raíces", emoji: "🌅", text: "Porque los atardeceres en la montaña contigo y con mi mamá son postales que guardo para siempre." },
  { id: 41, category: "Tu Amor de Papá", emoji: "🫂", text: "Porque antes que nada eres mi mejor amigo, mi confidente y el man en quien más confío en la vida." },
  { id: 42, category: "Tu Amor de Papá", emoji: "🎁", text: "Porque me has consentido muchísimo y siempre buscas la forma de darme gusto en todo lo que puedes." },
  { id: 43, category: "Tu Amor de Papá", emoji: "❤️", text: "Porque me cuidas la mente y los sentimientos con consejos llenos de amor y sin juzgarme." },
  { id: 44, category: "Tu Amor de Papá", emoji: "🙌", text: "Porque en mi fiesta de grado en Juanambú me alzaste en brazos muerto de la risa como cuando era chiquito." },
  { id: 45, category: "Tu Amor de Papá", emoji: "🦸", text: "Porque eres mi superhéroe de verdad, sin disfraz, pero con una fuerza enorme para cuidar a los tuyos." },
  { id: 46, category: "Tu Amor de Papá", emoji: "😌", text: "Porque aunque a veces la embarre o no me porte tan bien, siempre me corriges con cariño y me abrazas igual." },
  { id: 47, category: "Tu Amor de Papá", emoji: "🌟", text: "Porque saber todo lo que sufriste de niño y ver lo grande que eres hoy hace que te admire el triple." },
  { id: 48, category: "Tu Amor de Papá", emoji: "🥳", text: "Porque llegar a tus 51 años rodeado de tanto amor es la mejor fiesta que podemos celebrar en familia." },
  { id: 49, category: "Tu Amor de Papá", emoji: "🙏", text: "Porque le ruego a Dios y al universo que te den salud eterna y nunca te aparten de nuestro lado." },
  { id: 50, category: "Tu Amor de Papá", emoji: "🎂", text: "Porque eres Antony Nativel Salcedo Chávez, el mejor papá del planeta y el orgullo más grande que tengo, pa." },
];
