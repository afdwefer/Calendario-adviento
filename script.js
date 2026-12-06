/* ==========================================================================
   CONFIGURACIÓN PRINCIPAL (EDITA AQUÍ ANTES DE ENVIAR EL CALENDARIO)
   ========================================================================== */

// Cambia a true si quieres desbloquear todo al editar.
// Con false aplica el bloqueo real por fecha (puedes usar ?debug=true en la URL para probar).
const MODO_PRUEBA = false;

// Año del calendario (2026 = diciembre de 2026).
// Si el año actual supera este valor, todas las casillas quedan abiertas como recuerdo.
const ANIO_ADVIENTO = 2026;

// Fecha de inicio del desbloqueo progresivo de Poemas (formato "AAAA-MM-DD").
// El día 1 (5 de diciembre) desbloquea 2 poemas y suma 2 nuevos cada día.
const FECHA_INICIO_POEMAS = "2026-12-05";
const POEMAS_POR_DIA = 2;

// Carpeta y lista de archivos locales de audio (carpeta "musica/").
// Si agregas o quitas canciones en la carpeta, actualiza esta lista.
const CARPETA_MUSICA = "musica";
const LISTA_CANCIONES = [
  "505.mpeg",
  "Daydream-Jane´s Party.mpeg",
  "Honeymoon.mpeg",
  "In The Pool and In The Sea.mpeg",
  "je te laisserai des mots.mpeg",
  "Juliet.mpeg",
  "La Distancia - Manuel Medrano.mpeg",
  "Margaret - Lana del Rey.mpeg",
  "Nights Like This - The Kid Laroi.mpeg"
];

/* ==========================================================================
   CONTENIDO DE LOS 24 DÍAS (EDITA CADA DÍA A TU GUSTO)
   Cada entrada soporta:
   - titulo: string
   - texto: string (puede ser largo o un poema; respeta saltos de línea)
   - imagen: string (ruta local ej. "fotos/dia1.jpg" o URL; déjalo "" si no lleva foto)
   - enlaceTexto: string (texto del botón opcional)
   - enlaceUrl: string (URL opcional; déjalo "" si no lleva botón)
   ========================================================================== */
const CONTENIDO_DIAS = {
  1: {
    titulo: "Una de nuestras primeras fotos",
    texto:
      "Esta fue de una de las primeras fotos que me enviaste, al principio me agarro de sorpresa porque no me esperaba nada la vrdd jajajs\nMe dijiste que estabas enferma, que estabas por morir jaksk. A mí me hizo gracia y ternura ya que era la primera vez que alguien me trataba como tu lo hacías, me daba atención y no tenía que pedirla.",
    imagen: "Fotos/Foto de ella enferma.jpg",
    enlaceTexto: "",
    enlaceUrl: ""
  },
  2: {
    titulo: "Mi vida, mi existencia",
    texto:
      "Mi vida\nMi existencia\nMi paraíso\nEres….\nMi primavera\nMi felicidad\nMi amor\nMi deseo\nMi perla más valiosa\nMi reina\nMi amor que vale más que toda roma….\nMi único amor",
    imagen: "",
    enlaceTexto: "",
    enlaceUrl: ""
  },
  3: {
    titulo: "Nuestro primer Halloween",
    texto:
      "Recuerdo nuestro primer Halloween como amigos, recuerdo que hiciste varios planes para ese día y lo gracioso es que nada salió como querías jajajsjsjs\nPero al final con tus amigas hicieron una reu en tu casa y ya después se fueron a un tono por ahí. Por mi parte, con mis amigos buscamos tono durante 3h jajaja es que todo estaba clausurado.\nTambién que me dijiste para ir juntos como pareja, tu como Morticia y yo como Homero, pero no se pudo porque a ti amiga le terminaron justo unos días antes xd",
    imagen: "Fotos/Corona de cartas.jpg",
    enlaceTexto: "",
    enlaceUrl: ""
  },
  4: {
    titulo: "A veces te pienso",
    texto:
      "A veces te pienso\nOtras veces no\nSolo te extraño, extraño\nEl reírme contigo, el\nSaber que no importa\nLo que pueda pasar mañana\nSiempre y cuando este a tu lado..",
    imagen: "",
    enlaceTexto: "",
    enlaceUrl: ""
  },
  5: {
    titulo: "La broma de la prueba",
    texto:
      "Jdkakajakjaa como nos olvidarías de la ves que me hiciste una broma con una prueba de embarazo falsa pero tu pensabas que me iba a asustar y yo estaba feliz porque si quería ser papá jakakskak\nYa después te dije que si sabía que era falsa porque yo también junto a una amiga habíamos hecho la misma broma jajaj",
    imagen: "Fotos/Broma de la prueba.jpg",
    enlaceTexto: "",
    enlaceUrl: ""
  },
  6: {
    titulo: "Si mil noches duermo",
    texto:
      "Si mil noches duermo\notras mil noches más\nte sueño\ny es que en esa visita de Morfeo\nlos sentimientos de mi ser y corazón se pueden\nver reflejados\npero es una tragedia\nel despertar\nporque es ahí cuando ya no te\npuedo tener cerca de mí..",
    imagen: "",
    enlaceTexto: "",
    enlaceUrl: ""
  },
  7: {
    titulo: "La primera carta que hice en mi vida",
    texto:
      "¿Te acuerdas de esto? fue la primera carta que eh hecho en toda mi vida, no sé si aún la tengas o no, o no sé si la hallas leído, pero espero que si porque lo hice con mucho amor y eso que soy muy flojo o vago para las cosas, pero contigo no sé porque hago todo o me dan ganas de hacer todo por ti.\n\nAún tengo las cartas que me diste aquella navidad\nLas guardo por si nos reunimos en alguna otra oportunidad.",
    imagen: "Fotos/Carta doblada en corazón.jpg",
    enlaceTexto: "",
    enlaceUrl: ""
  },
  8: {
    titulo: "El dibujo en el celular",
    texto:
      "Esa fue una vez cuando fuiste a tu iglesia y yo estaba celoso porque estabas al lado de uno a quien tus papás si querían, y se pusieron a jugar entre tus amigos de la iglesia y te dibujaron jakjsjaj\nPor cierto, están igualitos el dibujo y tu jajakaaja",
    imagen: "Fotos/Dibujo en el celular.jpg",
    enlaceTexto: "",
    enlaceUrl: ""
  },
  9: {
    titulo: "Vale por una salida a comer",
    texto:
      "Este vale es para ir a comer a donde tú elijas, disfrutar del momento juntos. Tú escoges el lugar.",
    imagen: "",
    enlaceTexto: "",
    enlaceUrl: ""
  },
  10: {
    titulo: "LA CULPA FUE MÍA",
    texto:
      "LA CULPA FUE MÍA\nYo te quería,\nIncluso más de lo que debía.\nY ese fue mi error.\nPorque el quererte tanto\nte di el poder de destruirme,\nde apoderarte de cada uno\nde mis sentimientos,\nde realizar un completo caos en mí.\nTe entregue todo mi amor\npero no fue tu culpa\ntodo lo que nos paso..",
    imagen: "",
    enlaceTexto: "",
    enlaceUrl: ""
  },
  11: {
    titulo: "Cocochanel",
    texto:
      "No sé si lo recordarás, pero tú le pusiste de nombre cocochanel, jajajsjaja y tu mamá te decía que ese cocodrilo estaba feo jajaja\nSe que no te eh dado muchos regalos y quisiera darte más porque se que te hace feliz y aún más si es algo que te gusta y que es sorpresa. Me encantaría verte poder sonreír de nuevo, ver en tu rostro la alegría que me hace ser feliz a mí también",
    imagen: "Fotos/Cocochanel.jpg",
    enlaceTexto: "",
    enlaceUrl: ""
  },
  12: {
    titulo: "Partículas del universo",
    texto:
      "“Estamos hechos de partículas que han\nexistido desde el comienzo del universo.\nY me gusta pensar que esos átomos recorrieron\n14 millones de años, a través del tiempo\ny del espacio para crearnos. Y así\npudiéramos estar y completarnos el\nuno al otro.”\n\n-The Big Bang Theory.",
    imagen: "",
    enlaceTexto: "",
    enlaceUrl: ""
  },
  13: {
    titulo: "La olla quemada",
    texto:
      "Esta es una foto de lo bien que cocinas\nJdkakdjksjs\nComo se te va a quemar una olla con agua hirviendo jakajs\nAy ya perdón, pero es que, si me sorprendiste ese día, pero sé que fue porque estabas haciendo tu tarea y estabas muy concentrada. Ya el año que viene le regalo un juego de ollas a tu mami.",
    imagen: "Fotos/Olla quemada.jpg",
    enlaceTexto: "",
    enlaceUrl: ""
  },
  14: {
    titulo: "Nuestra confianza y tus chismes",
    texto:
      "Aaay que bonito que era cuando te ponías cariñosa y al otro momento toda fría jjskajsa\nExtraño más como éramos como amigos y como algo más porque siempre hubo esa confianza, que por mi parte siempre te contaba todo lo que me pasaba, aunque no era mucho, y me contabas todo lo que te pasaba y si era mucho y me gustaba escucharte más cuando venias con chisme jajajaja\nYo me sorprendía y eso que ni conocía a las personas de las que me hablas, pero aun así era interesante.\nNunca cambies Nicole🫶💗",
    imagen: "Fotos/Captura de chat.jpg",
    enlaceTexto: "",
    enlaceUrl: ""
  },
  15: {
    titulo: "No soy perfecto",
    texto:
      "No soy perfecto.\nDigo cosas estúpidas...\nA veces\nMe rio\ncuando no se supone\nque no debo\nhacerlo.\nSoy un poco\nsarcástico\ny tengo cicatrices…\ndejadas por personas\nque me hicieron mal\nProbablemente\nno cambiare.\nya no..\nPero hago una promesa\nque si te digo\nTE AMO\nLo digo con todo el corazón….",
    imagen: "",
    enlaceTexto: "",
    enlaceUrl: ""
  },
  16: {
    titulo: "Tu perfume de Navidad",
    texto:
      "Creooo, que de esto si te recuerdas, fue también en navidad, pero del año pasado y justo se te estaba acabando tu perfume, ese que huele tan ricooo, que es parte de ti, diooos como extraño ese perfume :c\nSi lo llegué a encontrar para comprarlo, pero mmm no pude porque en ese tiempo no tenía tarjeta, pero esta vez si yyyy adivinaaaa\nNooo, no te puedo comprar el perfume ahora\nPero si en enero porque ya tendré chamba, pero solo si me permites aún seguir en tu vida",
    imagen: "Fotos/Perfume de navidad.jpg",
    enlaceTexto: "",
    enlaceUrl: ""
  },
  17: {
    titulo: "Amar la rareza",
    texto:
      "“Para mí, el amor no tiene nada que ver\ncon la perfección, sino con encontrar\na alguien cuya rareza combine\ncon la tuya.\nAlguien que mire tu oscuridad\ny aun así\ndecida quedarse”\n\n-Tim Burton.",
    imagen: "",
    enlaceTexto: "",
    enlaceUrl: ""
  },
  18: {
    titulo: "Tus ojos",
    texto:
      "Esa vez tu me enviaste una foto de tus ojos y me emocioné muchisimoooooo tanto que hice un fondo de pantalla para mi celular que hasta el día de hoy no eh quitado. Como me encantaría ver de nuevo esos hermosos ojos tuyos, que en ellos se reflejan miles de sentimientos y es que eres capaz de controlar a quien se mire directamente en ellos.",
    imagen: "Fotos/Foto de los ojos.jpg",
    enlaceTexto: "",
    enlaceUrl: ""
  },
  19: {
    titulo: "Amarte no fue una decisión",
    texto:
      "Amarte no fue una decisión\nni se cuando empecé a hacerlo.\nMe duele, claro que me duele,\npero, también me hace muy feliz\neh encontrado nueva vida al\nmirar el mundo con estos ojos que están llenos\nde sentimiento de amor por ti\nlo mejor de todo es que eso no cambiara\nte amare y estaré ahí para ti por siempre.",
    imagen: "",
    enlaceTexto: "",
    enlaceUrl: ""
  },
  20: {
    titulo: "Nicole mi amor",
    texto:
      "Nicole mi amor eres mi vida y mi pasión,\nEres mi realidad y mi fantasía, no,\nEres mi realidad, eres lo que tanta ama y anhela mi corazón,\nEres mi primer amor y el último,\nSi no te tengo muero por ti,\nMi cuerpo necesita tanto tu presencia porque eres mi alma gemela ...\nEres mi amor y mi esperanza, no tengo otra compañera más que tú ...\nEres lo más precioso que tengo en la vida,\nEs por ti que existo en este universo,\nSi tuviera que elegir a alguien después de la muerte juro que te elegiría a ti,\nEs la verdad, porque no hay otro rostro tan hermoso ...\nQue los ojos de todo el mundo lloren, pero que no lo hagan los tuyos porque de hacerlos yo derramaría sangre en lugar de lagrima ...\nQue todo el mundo se enfade, pero te lo ruego amor mío, no te enfades tú ...\nSi te enfadaras explotaría de ira solo por ti mi alma gemela,\nApiádate de este amante que solo ve tu magnificencia,\nPero no lo tientes con tu belleza porque es un pobre enamorado que no lo soportaría,\nMira a tu alrededor y contempla todo esto, no es más que una intima porción de la hermosura que habita en tu rostro y en tus ojos ...\nTodo el universo palidece ante la belleza que hay en ti,\nEste pobre enamorado no puede vivir sin tus preciosos ojos,\nPor favor no se los quites.",
    imagen: "",
    enlaceTexto: "",
    enlaceUrl: ""
  },
  21: {
    titulo: "Ojos color café",
    texto:
      "“Me perdí en su mirada,\nes que el color de sus ojos\nme encantaban; no era\nni azules, ni verdes. Eran\ncolor café, café que quita el\nsueño, café que producen\ndesvelos.”\n\n-Mario Benedeti.",
    imagen: "",
    enlaceTexto: "",
    enlaceUrl: ""
  },
  22: {
    titulo: "Vale por lo que tu corazón pida",
    texto:
      "Hoy este vale es totalmente tuyo: pídeme lo que quieras, ya sea una salida, un regalo o cualquier detalle que te haga sonreír. Si está en mis manos, me encantará cumplirlo.",
    imagen: "",
    enlaceTexto: "",
    enlaceUrl: ""
  },
  23: {
    titulo: "Una sola vida contigo",
    texto:
      "“Y eso es lo que eh estado esperando,\ntodo este tiempo,\nrenunciar a todas las vidas\nposibles,\npor una sola, contigo”",
    imagen: "",
    enlaceTexto: "",
    enlaceUrl: ""
  },
  24: {
    titulo: "24 de Diciembre · Tú y yo",
    texto:
      "“No será fácil, será muy difícil. Y tendremos que\nesforzarnos todos los días, pero deseo hacerlo\nporque te quiero. Quiero todo de ti,\npara siempre, tú y yo todos los días.”\n\n-Diario de una pasión.\n\nLlegamos al final de estos veinticuatro días. Cada fotografía, cada risa, cada poema y cada recuerdo guardado aquí es una forma sincera de decirte lo mucho que significas para mí y lo feliz que me hace haber coincidido contigo.\n\nFeliz Navidad, Nicole.",
    imagen: "",
    enlaceTexto: "",
    enlaceUrl: ""
  }
};

/* ==========================================================================
   POEMAS PARA EL MODAL DE "POEMAS" (PARTES 1 Y 2 COMPLETAS: 31 POEMAS)
   ========================================================================== */
const POEMAS = [
  {
    titulo: "I. Con esta mano",
    dedicatoria: "-El cadáver de la novia.",
    texto:
      "“Con esta mano,\nYo sostendré tus anhelos.\nTu copa nunca estará vacía,\nporque yo seré tu vino.\nCon esta vela,\nAlumbrare tu camino\nen la oscuridad.\nY con este anillo, te pido que seas mía.”"
  },
  {
    titulo: "II. Te quiero para volvernos",
    dedicatoria: "-Mario Benedetti.",
    texto:
      "“Te quiero para volvernos\nlocos de risa, ebrios de nada y\npasear sin prisa por las calles,\neso sí, tomados de la mano,\nmejor dicho,,, del corazón."
  },
  {
    titulo: "III. Y no digas que no te quise",
    dedicatoria: "-Mario Benedetti.",
    texto:
      "“Y no digas que no te\nquise, porque intenté\nentenderte hasta cuando\nmás me lastimaste”."
  },
  {
    titulo: "IV. Si te caes, te levanto",
    dedicatoria: "-Julio Cortázar.",
    texto:
      "Si te caes, te levanto\ny, si no puedo,\nme tumbo a tu lado."
  },
  {
    titulo: "V. Si hago cosas por ti",
    dedicatoria: "-Mario Benedetti.",
    texto:
      "Si hago cosas por ti, no es para\nque me quieras, es para que sepas\nque te quiero."
  },
  {
    titulo: "VI. Si no eres el amor de mi vida",
    dedicatoria: "-Shakespeare.",
    texto:
      "“Si no eres el amor de mi vida,\nDiré que me equivoqué de vida,\nPero no de amor”"
  },
  {
    titulo: "VII. En mis sueños",
    dedicatoria: "-Shakespeare.",
    texto:
      "“En mis sueños te conviertes\nen mi vida entera pero en mi\nvida tan solo eres un sueño en\nel que no puedo dejar de pensar”"
  },
  {
    titulo: "VIII. He sobrevivido otro día",
    dedicatoria: "-Pablo Neruda.",
    texto:
      "“He sobrevivido otro día sin\nsaber de ti, sin escribirte, sin\nextrañarte. He sobrevivido\notro día…. Solo me falta el resto\nDe mi vida.”"
  },
  {
    titulo: "IX. Dicen que el insomnio",
    dedicatoria: "-Pablo Neruda.",
    texto:
      "“Dicen que el insomnio\nes por falta de sueño; el\nmío es por falta de ti, es\nque tú eres mi sueño, y\nme faltas aquí”"
  },
  {
    titulo: "X. Que dure lo que tenga que durar",
    dedicatoria: "-Mario Benedetti.",
    texto:
      "“Que dure lo que tenga que\ndurar. Que dure meses, días\no años, que dure una vida\nentera, que dure un segundo, que\ndure un susurro pero que sea\ncontigo”."
  },
  {
    titulo: "XI. Tenerte enfrente",
    dedicatoria: "-El extraño mundo de Jack.",
    texto:
      "Tenerte enfrente\nhoy y por siempre\npues nuestro amor\nes una realidad\nhasta la eternidad."
  },
  {
    titulo: "XII. Nunca digas…",
    dedicatoria: "",
    texto:
      "“Nunca digas….\nQue amas a alguien\nsi nunca has visto su ira,\nsus malos habito,\nsus creencias absurdas\ny\nSus contradicciones.\nTodos pueden amar\na una puesta del Sol y la alegría.\nSolo algunos son capaces de amar el caos “"
  },
  {
    titulo: "XIII. Dime todas las cosas",
    dedicatoria: "-Edgar Allan Poe.",
    texto:
      "“Dime todas las cosas\nterribles que has hecho y\ndéjame amarte de todos\nmodos”"
  },
  {
    titulo: "XIV. Te quiero así como eres",
    dedicatoria: "-Mario Benedetti.",
    texto:
      "“….Te quiero así como eres.\nCon todo lo bueno que no ves,\nCon todo lo malo que dices tener”."
  },
  {
    titulo: "XV. Supongo que los besos",
    dedicatoria: "",
    texto:
      "“Supongo que los besos\nEstán bien, pero preferiría\nQue te inyectes mi sangre\nPara siempre estar dentro de\nTi…”"
  },
  {
    titulo: "XVI. Abrir mi pecho",
    dedicatoria: "-Tim Burton.",
    texto:
      "Abrir mi pecho y saque\nmi corazón te lo regale\nen una caja con un lindo listón.\nTomé mi sangre y lo hice fragancia\nPor favor pórtame con elegancia.\nTe entregaré mi piel\ny mis huesos\nporfavor\nforma un hogar con ellos…."
  },
  {
    titulo: "XVII. Te encontré entre las sombras",
    dedicatoria: "-Tim Burton.",
    texto:
      "“Te encontré entre\nlas sombras, y desdé\nentonces, ya no le\ntemo a la oscuridad”"
  },
  {
    titulo: "XVIII. Te quiero",
    dedicatoria: "",
    texto:
      "Te quiero\nNo me gusta esperar\nPero igual te espero\nSoy vulnerable a tu\nLado más amable\nSoy carcelero de tu\nLado más grosero\nSoy el soldado de tu\nLado más malvado\nAhora recuerdo la\nPrimera vez que te reíste\nY las ganas que me dieron\nDe que se me ocurra un chiste\nY si te abrazo, es para sentir\nQue a nuestro amor\nNunca podrán sacarlo\n de raíz"
  },
  {
    titulo: "XIX. ¿Cómo se puede sentir?",
    dedicatoria: "",
    texto:
      "¿Cómo se puede sentir\nTantas cosas en tan poco\ntiempo, y no morir?"
  },
  {
    titulo: "XX. Nido en mi universo",
    dedicatoria: "",
    texto:
      "Tú puedes hacer un gran\nnido en mi universo\nPuedes hacer lo que quieras\nconmigo."
  },
  {
    titulo: "XXI. Sos lo que me das paz",
    dedicatoria: "",
    texto:
      "Sos lo que me das paz\nLo que andaba\nbuscando\nY esa felicidad\nQue hace que\nande sonriendo"
  },
  {
    titulo: "XXII. Quiero verte feliz",
    dedicatoria: "",
    texto:
      "Quiero verte feliz\nMejor si es al lado de mí."
  },
  {
    titulo: "XXIII. Nunca dudes",
    dedicatoria: "",
    texto:
      "Nunca dudes que\nte extraño\nNunca dudes que\nte amo"
  },
  {
    titulo: "XXIV. ¿Quién te va a querer?",
    dedicatoria: "",
    texto:
      "¿Quién te va a querer\nTanto, tanto como yo?"
  },
  {
    titulo: "XXV. Demasiado ocupado",
    dedicatoria: "",
    texto:
      "Estoy demasiado ocupado\nsiendo tuyo como para\nenamorarme de alguien más."
  },
  {
    titulo: "XXVI. Mira lo cursi",
    dedicatoria: "",
    texto:
      "Mira lo cursi que me has convertido\nSi esto no es amor\nentonces soy un loco\nsin motivo"
  },
  {
    titulo: "XXVII. Andábamos sin buscarnos",
    dedicatoria: "",
    texto:
      "Andábamos\nsin buscarnos\nAunque sabiendo que\nandábamos para\nencontrarnos"
  },
  {
    titulo: "XXVIII. Amor a primera vista",
    dedicatoria: "",
    texto:
      "Y aunque no creo en\nel amor a primera\nvista\nCreo en el querer a\nprimera noche\n(es una letra, si creo en el amor a primera vista)"
  },
  {
    titulo: "XXIX. A través de mis ojos",
    dedicatoria: "",
    texto:
      "Si, a través de mis ojos,\ntú te vieras\nY en mi cuerpo sintieras\nlo que me inspiras\nTe vieras con sed abrazarte\nquisieras\nYa que esa es la forma en la que\nEstos ojos te miran…"
  },
  {
    titulo: "XXX. Yo no elegí amarte",
    dedicatoria: "",
    texto:
      "Yo no elegí amarte\nsimplemente te amo.\nAsí que me hago el\ntonto y sigo la corriente."
  },
  {
    titulo: "XXXI. Por fuera sos linda",
    dedicatoria: "",
    texto:
      "Por fuera sos linda\nPero es que por dentro no hay\notra como vos\nNi pensándola dos veces\nSos un ser libre y te deseo lo\nmejor\nPor eso te quiero pa’ mi los\ndías, los años, los meses."
  }
];

/* ==========================================================================
   CONSTANTES DEL TABLERO Y MENSAJES DE BLOQUEO
   ========================================================================== */

// Orden desordenado fijo (empaqueta sin huecos en 6 columnas y en 3 columnas)
const ORDEN_TABLERO = [
  12, 7, 3, 19, 14, 5,
  22, 1, 18, 9, 16, 4,
  24, 11, 2, 20, 8, 15,
  6, 23, 10, 17, 13, 21
];

// Clases para las cajas de regalo de distintos tamaños
const TAMANIOS_ESPECIALES = {
  7: "gift-box--wide",
  14: "gift-box--tall",
  18: "gift-box--wide",
  24: "gift-box--grand"
};

// Las 3 frases exactas cuando se intenta abrir una casilla antes de tiempo
const FRASES_BLOQUEO = [
  "regresa mañana oe, aun no es la fecha",
  "ya te dije que regreses mañana? regresa mañanaaaaaa",
  "sí sigues intentando te vas a quedar ciega, coja y manca"
];

const STORAGE_KEY = "calendario_adviento_abiertos_v1";

/* ==========================================================================
   ESTADO Y UTILIDADES DE FECHA / DEBUG
   ========================================================================== */
function obtenerModoPrueba() {
  const params = new URLSearchParams(window.location.search);
  const debugParam = params.get("debug");
  if (debugParam === "true") return true;
  if (debugParam === "false") return false;
  return MODO_PRUEBA;
}

const ES_MODO_PRUEBA = obtenerModoPrueba();

function obtenerEstadoFecha(dia, fechaActual = new Date()) {
  const anio = fechaActual.getFullYear();
  const mes = fechaActual.getMonth(); // 0 = enero, 11 = diciembre
  const diaMes = fechaActual.getDate();

  const esHoy = anio === ANIO_ADVIENTO && mes === 11 && diaMes === dia;

  if (ES_MODO_PRUEBA) {
    return { desbloqueado: true, esHoy };
  }

  if (anio > ANIO_ADVIENTO) {
    return { desbloqueado: true, esHoy: false };
  }

  if (anio < ANIO_ADVIENTO || mes < 11) {
    return { desbloqueado: false, esHoy: false };
  }

  return {
    desbloqueado: diaMes >= dia,
    esHoy
  };
}

function leerDiasAbiertos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? new Set(parsed) : new Set();
  } catch {
    return new Set();
  }
}

function guardarDiasAbiertos(setDias) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...setDias]));
  } catch {
    // Si el almacenamiento está restringido, el calendario sigue funcionando en memoria
  }
}

let diasAbiertos = leerDiasAbiertos();

/* ==========================================================================
   TOAST EMERGENTE
   ========================================================================== */
function mostrarToast(mensaje) {
  const container = document.getElementById("toast-container");
  if (!container) return;

  // Mantiene como máximo 2 avisos visibles para no saturar la pantalla
  while (container.children.length >= 2) {
    container.removeChild(container.firstElementChild);
  }

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = mensaje;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("is-leaving");
    toast.addEventListener(
      "animationend",
      () => {
        toast.remove();
      },
      { once: true }
    );
  }, 3000);
}

/* ==========================================================================
   CUENTA REGRESIVA HACIA EL 24 DE DICIEMBRE
   ========================================================================== */
function actualizarContador() {
  const labelEl = document.getElementById("countdown-label");
  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minutesEl = document.getElementById("cd-minutes");
  const secondsEl = document.getElementById("cd-seconds");
  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  const ahora = new Date();
  const objetivo = new Date(ANIO_ADVIENTO, 11, 24, 0, 0, 0);
  const diff = objetivo.getTime() - ahora.getTime();

  const pad = (n) => String(Math.max(0, n)).padStart(2, "0");

  if (diff <= 0) {
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";

    const esNochebuena =
      ahora.getFullYear() === ANIO_ADVIENTO &&
      ahora.getMonth() === 11 &&
      ahora.getDate() === 24;

    if (labelEl) {
      labelEl.textContent = esNochebuena
        ? "¡Hoy es 24 de diciembre!"
        : "El 24 de diciembre ya llegó ✦";
    }
    return;
  }

  const totalSeg = Math.floor(diff / 1000);
  const dias = Math.floor(totalSeg / 86400);
  const horas = Math.floor((totalSeg % 86400) / 3600);
  const minutos = Math.floor((totalSeg % 3600) / 60);
  const segundos = totalSeg % 60;

  daysEl.textContent = pad(dias);
  hoursEl.textContent = pad(horas);
  minutesEl.textContent = pad(minutos);
  secondsEl.textContent = pad(segundos);
}

/* ==========================================================================
   RENDERIZADO DEL CALENDARIO (ESTILO CAJAS DE REGALO)
   ========================================================================== */
function crearIconoCandado() {
  return `
    <span class="lock-badge" aria-hidden="true" title="Aún bloqueado">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <rect x="4" y="11" width="16" height="10" rx="2"></rect>
        <path d="M8 11V7a4 4 0 0 1 8 0v4"></path>
      </svg>
    </span>
  `;
}

function crearFiligranaEsquina(clasePosicion) {
  return `
    <svg class="gift-filigree ${clasePosicion}" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M2 18V8C2 4.686 4.686 2 8 2H18" stroke="currentColor" stroke-width="1.2" />
      <path d="M6 13C6 8.5 8.5 6 13 6" stroke="currentColor" stroke-width="0.9" stroke-opacity="0.7" />
      <circle cx="6" cy="6" r="1.4" fill="currentColor" />
    </svg>
  `;
}

function renderizarCalendario() {
  const grid = document.getElementById("calendar-grid");
  if (!grid) return;

  grid.innerHTML = "";
  const ahora = new Date();

  ORDEN_TABLERO.forEach((dia) => {
    const { desbloqueado, esHoy } = obtenerEstadoFecha(dia, ahora);
    const yaAbierto = diasAbiertos.has(dia);
    const claseEspecial = TAMANIOS_ESPECIALES[dia] || "";

    const card = document.createElement("button");
    card.type = "button";
    card.dataset.day = String(dia);

    const clases = ["gift-box"];
    if (claseEspecial) clases.push(claseEspecial);
    clases.push(desbloqueado ? "is-unlocked" : "is-locked");
    if (esHoy) clases.push("is-today");
    if (yaAbierto && desbloqueado) clases.push("is-opened");
    card.className = clases.join(" ");

    let estadoTexto = "";
    if (!desbloqueado) {
      estadoTexto = "Bloqueado";
    } else if (esHoy) {
      estadoTexto = "Hoy";
    } else if (yaAbierto) {
      estadoTexto = "Abierto";
    } else {
      estadoTexto = "Disponible";
    }

    card.setAttribute(
      "aria-label",
      `Día ${dia} de diciembre, ${estadoTexto}`
    );

    card.innerHTML = `
      <span class="gift-ribbon-v" aria-hidden="true"></span>
      <span class="gift-ribbon-h" aria-hidden="true"></span>
      ${crearFiligranaEsquina("gift-filigree--tl")}
      ${crearFiligranaEsquina("gift-filigree--br")}
      ${!desbloqueado ? crearIconoCandado() : ""}
      ${yaAbierto && desbloqueado ? '<span class="opened-badge">Abierto</span>' : ""}
      <div class="gift-content">
        <span class="gift-number">${dia}</span>
        ${esHoy ? '<span class="gift-status-label">Hoy</span>' : ""}
      </div>
    `;

    card.addEventListener("click", () => manejarClicCasilla(dia, card));
    grid.appendChild(card);
  });
}

function manejarClicCasilla(dia, cardElement) {
  const { desbloqueado } = obtenerEstadoFecha(dia, new Date());

  if (!desbloqueado) {
    // Reinicia la animación de vibración si se vuelve a hacer clic rápido
    cardElement.classList.remove("is-shaking");
    void cardElement.offsetWidth;
    cardElement.classList.add("is-shaking");

    const frase = FRASES_BLOQUEO[Math.floor(Math.random() * FRASES_BLOQUEO.length)];
    mostrarToast(frase);
    return;
  }

  if (!diasAbiertos.has(dia)) {
    diasAbiertos.add(dia);
    guardarDiasAbiertos(diasAbiertos);
    renderizarCalendario();
  }

  abrirModalDia(dia);
}

/* ==========================================================================
   MODAL DE DÍA ABIERTO
   ========================================================================== */
const dayModal = document.getElementById("day-modal");
const closeDayModalBtn = document.getElementById("close-day-modal");

function abrirModalDia(dia) {
  const data = CONTENIDO_DIAS[dia] || {
    titulo: `Día ${dia}`,
    texto: "Agrega aquí tu mensaje para este día.",
    imagen: "",
    enlaceTexto: "",
    enlaceUrl: ""
  };

  const badgeEl = document.getElementById("modal-day-badge");
  const titleEl = document.getElementById("modal-day-title");
  const textEl = document.getElementById("modal-day-text");
  const imgWrapper = document.getElementById("modal-image-wrapper");
  const imgEl = document.getElementById("modal-day-image");
  const linkWrapper = document.getElementById("modal-link-wrapper");
  const linkEl = document.getElementById("modal-day-link");

  badgeEl.textContent = `Día ${dia} de Diciembre`;
  titleEl.textContent = data.titulo;
  textEl.textContent = data.texto;

  // Imagen opcional
  if (data.imagen && data.imagen.trim() !== "") {
    imgEl.src = encodeURI(data.imagen);
    imgEl.alt = data.titulo;
    imgWrapper.classList.remove("hidden");
    imgEl.onerror = () => {
      imgWrapper.classList.add("hidden");
    };
  } else {
    imgEl.removeAttribute("src");
    imgWrapper.classList.add("hidden");
  }

  // Enlace / botón opcional
  if (data.enlaceUrl && data.enlaceUrl.trim() !== "") {
    linkEl.href = data.enlaceUrl;
    linkEl.textContent = data.enlaceTexto || "Abrir enlace";
    linkWrapper.classList.remove("hidden");
  } else {
    linkEl.href = "#";
    linkWrapper.classList.add("hidden");
  }

  dayModal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function cerrarModal(modalElement) {
  if (!modalElement) return;
  modalElement.classList.add("hidden");
  document.body.style.overflow = "";
}

/* ==========================================================================
   MODAL DE POEMAS
   ========================================================================== */
const poemsModal = document.getElementById("poems-modal");
const openPoemsBtn = document.getElementById("open-poems-btn");
const closePoemsModalBtn = document.getElementById("close-poems-modal");

let poemaActivoIndex = 0;

function parsearFechaLocal(fechaISO) {
  const [anio, mes, dia] = fechaISO.split("-").map(Number);
  return new Date(anio, (mes || 1) - 1, dia || 1, 0, 0, 0, 0);
}

function formatearFechaLarga(fecha) {
  const meses = [
    "enero", "febrero", "marzo", "abril", "mayo", "junio",
    "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"
  ];
  return `${fecha.getDate()} de ${meses[fecha.getMonth()]}`;
}

function obtenerEstadoPoemas(fechaActual = new Date()) {
  const inicioLocal = parsearFechaLocal(FECHA_INICIO_POEMAS);
  const hoyLocal = new Date(
    fechaActual.getFullYear(),
    fechaActual.getMonth(),
    fechaActual.getDate(),
    0, 0, 0, 0
  );
  const msPorDia = 24 * 60 * 60 * 1000;
  const diffDias = Math.round((hoyLocal.getTime() - inicioLocal.getTime()) / msPorDia);

  if (ES_MODO_PRUEBA) {
    return {
      inicioLocal,
      diffDias,
      desbloqueados: POEMAS.length,
      mananaDesbloquean: 0
    };
  }

  if (diffDias < 0) {
    return {
      inicioLocal,
      diffDias,
      desbloqueados: 0,
      mananaDesbloquean: Math.min(POEMAS_POR_DIA, POEMAS.length)
    };
  }

  const diasActivos = diffDias + 1;
  const desbloqueados = Math.min(diasActivos * POEMAS_POR_DIA, POEMAS.length);
  const restantes = Math.max(0, POEMAS.length - desbloqueados);

  return {
    inicioLocal,
    diffDias,
    desbloqueados,
    mananaDesbloquean: Math.min(POEMAS_POR_DIA, restantes)
  };
}

function textoProximoDesbloqueo(estado) {
  if (ES_MODO_PRUEBA) {
    return `Modo prueba activo · ${POEMAS.length} de ${POEMAS.length} poemas desbloqueados`;
  }

  const { desbloqueados, mananaDesbloquean, diffDias, inicioLocal } = estado;

  if (desbloqueados >= POEMAS.length) {
    return `Todos los poemas desbloqueados (${POEMAS.length} de ${POEMAS.length}) ✦`;
  }

  if (diffDias < -1) {
    return `${desbloqueados} de ${POEMAS.length} desbloqueados · Empieza el ${formatearFechaLarga(inicioLocal)} (${POEMAS_POR_DIA} por día)`;
  }

  const cantidadTexto =
    mananaDesbloquean === 1 ? "1 poema nuevo" : `${mananaDesbloquean} poemas nuevos`;
  const verbo = mananaDesbloquean === 1 ? "se desbloquea" : "se desbloquean";

  return `${desbloqueados} de ${POEMAS.length} desbloqueados · Mañana ${verbo} ${cantidadTexto}`;
}

function renderizarPoemas() {
  const tabsEl = document.getElementById("poems-tabs");
  const statusEl = document.getElementById("poems-unlock-status");
  const unlockedEl = document.getElementById("poem-unlocked-content");
  const lockedEl = document.getElementById("poem-locked-content");
  const titleEl = document.getElementById("poem-stage-title");
  const dedicationEl = document.getElementById("poem-stage-dedication");
  const bodyEl = document.getElementById("poem-stage-body");
  const lockedTitleEl = document.getElementById("poem-locked-title");
  const lockedDateEl = document.getElementById("poem-locked-date");
  const lockedHintEl = document.getElementById("poem-locked-hint");
  const counterEl = document.getElementById("poem-counter");
  if (!tabsEl || !titleEl || !dedicationEl || !bodyEl) return;

  const estado = obtenerEstadoPoemas(new Date());

  if (statusEl) {
    statusEl.textContent = textoProximoDesbloqueo(estado);
  }

  tabsEl.innerHTML = "";
  let botonActivo = null;

  POEMAS.forEach((poema, idx) => {
    const desbloqueado = idx < estado.desbloqueados;
    const romano = (poema.titulo.split(".")[0] || String(idx + 1)).trim();
    const esActivo = idx === poemaActivoIndex;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.role = "tab";
    btn.className = `poem-tab-btn${esActivo ? " is-active" : ""}${!desbloqueado ? " is-locked" : ""}`;
    btn.setAttribute("aria-selected", String(esActivo));

    if (desbloqueado) {
      btn.textContent = poema.titulo;
    } else {
      btn.innerHTML = `
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="4" y="11" width="16" height="10" rx="2"></rect>
          <path d="M8 11V7a4 4 0 0 1 8 0v4"></path>
        </svg>
        <span>Poema ${romano}</span>
      `;
    }

    btn.addEventListener("click", () => {
      poemaActivoIndex = idx;
      renderizarPoemas();
      if (!desbloqueado) {
        const nuevoBtn = tabsEl.children[idx];
        if (nuevoBtn) {
          nuevoBtn.classList.remove("is-shaking");
          void nuevoBtn.offsetWidth;
          nuevoBtn.classList.add("is-shaking");
        }
      }
    });

    if (esActivo) botonActivo = btn;
    tabsEl.appendChild(btn);
  });

  if (botonActivo) {
    botonActivo.scrollIntoView({ block: "nearest", inline: "nearest" });
  }

  const activo = POEMAS[poemaActivoIndex] || POEMAS[0];
  const estaDesbloqueado = poemaActivoIndex < estado.desbloqueados;

  if (activo && estaDesbloqueado) {
    unlockedEl?.classList.remove("hidden");
    lockedEl?.classList.add("hidden");
    titleEl.textContent = activo.titulo;
    dedicationEl.textContent = activo.dedicatoria || "";
    dedicationEl.classList.toggle("hidden", !activo.dedicatoria);
    bodyEl.textContent = activo.texto;
  } else if (activo) {
    unlockedEl?.classList.add("hidden");
    lockedEl?.classList.remove("hidden");

    const romano = (activo.titulo.split(".")[0] || String(poemaActivoIndex + 1)).trim();
    const diaOffset = Math.floor(poemaActivoIndex / POEMAS_POR_DIA);
    const fechaDesbloqueo = new Date(
      estado.inicioLocal.getFullYear(),
      estado.inicioLocal.getMonth(),
      estado.inicioLocal.getDate() + diaOffset
    );

    if (lockedTitleEl) {
      lockedTitleEl.textContent = `Poema ${romano} · Aún guardado`;
    }
    if (lockedDateEl) {
      lockedDateEl.textContent = `Disponible el ${formatearFechaLarga(fechaDesbloqueo)}`;
    }
    if (lockedHintEl) {
      if (estado.diffDias < -1) {
        lockedHintEl.textContent = `El desbloqueo comienza el ${formatearFechaLarga(estado.inicioLocal)} con ${POEMAS_POR_DIA} poemas por día.`;
      } else {
        const cant = estado.mananaDesbloquean === 1 ? "1 poema nuevo" : `${estado.mananaDesbloquean} poemas nuevos`;
        const verb = estado.mananaDesbloquean === 1 ? "se desbloquea" : "se desbloquean";
        lockedHintEl.textContent = `Para mantener la intriga, mañana ${verb} ${cant}. Vuelve pronto.`;
      }
    }
  }

  if (counterEl) {
    counterEl.textContent = POEMAS.length > 0 ? `${poemaActivoIndex + 1} / ${POEMAS.length}` : "0 / 0";
  }
}

/* ==========================================================================
   REPRODUCTOR DE MÚSICA LOCAL COLAPSABLE (CARPETA "musica/")
   ========================================================================== */
function formatearTituloCancion(nombreArchivo) {
  return nombreArchivo.replace(/\.[^/.]+$/, "");
}

function formatearTiempo(segundos) {
  if (!Number.isFinite(segundos) || segundos < 0) return "0:00";
  const mins = Math.floor(segundos / 60);
  const segs = Math.floor(segundos % 60);
  return `${mins}:${String(segs).padStart(2, "0")}`;
}

function inicializarMusica() {
  const widget = document.getElementById("music-widget");
  const toggleBtn = document.getElementById("music-toggle-btn");
  const toggleLabel = document.getElementById("music-toggle-label");
  const chevron = document.getElementById("music-chevron");
  const audio = document.getElementById("audio-player");
  const titleEl = document.getElementById("music-track-title");
  const statusEl = document.getElementById("music-track-status");
  const countEl = document.getElementById("music-track-count");
  const progressEl = document.getElementById("music-progress");
  const currentTimeEl = document.getElementById("music-current-time");
  const durationEl = document.getElementById("music-duration");
  const prevBtn = document.getElementById("music-prev-btn");
  const playBtn = document.getElementById("music-play-btn");
  const iconPlay = document.getElementById("icon-play");
  const iconPause = document.getElementById("icon-pause");
  const nextBtn = document.getElementById("music-next-btn");
  const listToggleBtn = document.getElementById("music-playlist-toggle");
  const tracklistEl = document.getElementById("music-tracklist");

  if (!widget || !toggleBtn || !audio || !playBtn || !progressEl) return;

  let indiceActual = 0;
  let arrastrandoProgreso = false;

  const sincronizarEstadoVisual = (reproduciendo) => {
    widget.classList.toggle("is-playing", reproduciendo);
    iconPlay?.classList.toggle("hidden", reproduciendo);
    iconPause?.classList.toggle("hidden", !reproduciendo);
    playBtn.setAttribute("aria-label", reproduciendo ? "Pausar" : "Reproducir");

    const tituloActual = LISTA_CANCIONES[indiceActual]
      ? formatearTituloCancion(LISTA_CANCIONES[indiceActual])
      : "Sin canciones";

    if (statusEl) {
      statusEl.textContent = reproduciendo ? "Reproduciendo ahora" : "Pausado";
    }
    if (toggleLabel) {
      toggleLabel.textContent = reproduciendo ? tituloActual : "Nuestra Música";
    }
  };

  const actualizarBarraProgreso = (porcentaje) => {
    const clamped = Math.min(100, Math.max(0, porcentaje));
    progressEl.value = String(clamped);
    progressEl.style.setProperty("--progress", `${clamped}%`);
  };

  const renderizarListaCanciones = () => {
    if (!tracklistEl) return;
    tracklistEl.innerHTML = "";

    LISTA_CANCIONES.forEach((archivo, idx) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `music-track-item${idx === indiceActual ? " is-active" : ""}`;
      btn.innerHTML = `
        <span class="music-track-num">${idx + 1}.</span>
        <span class="music-track-name">${formatearTituloCancion(archivo)}</span>
      `;
      btn.addEventListener("click", () => {
        cargarCancion(idx, true);
      });
      li.appendChild(btn);
      tracklistEl.appendChild(li);
    });
  };

  const cargarCancion = (indice, autoPlay = false) => {
    if (LISTA_CANCIONES.length === 0) {
      if (titleEl) titleEl.textContent = "Sin canciones en musica/";
      if (countEl) countEl.textContent = "0 / 0";
      sincronizarEstadoVisual(false);
      return;
    }

    indiceActual = (indice + LISTA_CANCIONES.length) % LISTA_CANCIONES.length;
    const archivo = LISTA_CANCIONES[indiceActual];
    const titulo = formatearTituloCancion(archivo);

    audio.src = `${CARPETA_MUSICA}/${encodeURIComponent(archivo)}`;
    audio.load();

    if (titleEl) {
      titleEl.textContent = titulo;
      titleEl.title = titulo;
    }
    if (countEl) {
      countEl.textContent = `${indiceActual + 1} / ${LISTA_CANCIONES.length}`;
    }
    if (currentTimeEl) currentTimeEl.textContent = "0:00";
    if (durationEl) durationEl.textContent = "0:00";
    actualizarBarraProgreso(0);
    renderizarListaCanciones();

    if (autoPlay) {
      audio
        .play()
        .then(() => sincronizarEstadoVisual(true))
        .catch(() => sincronizarEstadoVisual(false));
    } else {
      sincronizarEstadoVisual(false);
    }
  };

  const alternarReproduccion = () => {
    if (LISTA_CANCIONES.length === 0) return;

    if (audio.paused) {
      audio
        .play()
        .then(() => sincronizarEstadoVisual(true))
        .catch(() => {
          sincronizarEstadoVisual(false);
          mostrarToast("No se pudo reproducir el archivo de audio.");
        });
    } else {
      audio.pause();
      sincronizarEstadoVisual(false);
    }
  };

  toggleBtn.addEventListener("click", () => {
    const estaColapsado = widget.classList.toggle("is-collapsed");
    toggleBtn.setAttribute("aria-expanded", String(!estaColapsado));
    if (chevron) {
      chevron.textContent = estaColapsado ? "▲" : "▼";
    }
  });

  listToggleBtn?.addEventListener("click", () => {
    if (!tracklistEl) return;
    const oculta = tracklistEl.classList.toggle("hidden");
    listToggleBtn.setAttribute("aria-expanded", String(!oculta));
    listToggleBtn.textContent = oculta ? "Lista ▾" : "Lista ▴";
  });

  playBtn.addEventListener("click", alternarReproduccion);
  prevBtn?.addEventListener("click", () => cargarCancion(indiceActual - 1, true));
  nextBtn?.addEventListener("click", () => cargarCancion(indiceActual + 1, true));

  audio.addEventListener("loadedmetadata", () => {
    if (durationEl) {
      durationEl.textContent = formatearTiempo(audio.duration);
    }
  });

  audio.addEventListener("timeupdate", () => {
    if (arrastrandoProgreso || !audio.duration) return;
    const pct = (audio.currentTime / audio.duration) * 100;
    actualizarBarraProgreso(pct);
    if (currentTimeEl) {
      currentTimeEl.textContent = formatearTiempo(audio.currentTime);
    }
  });

  audio.addEventListener("ended", () => {
    cargarCancion(indiceActual + 1, true);
  });

  audio.addEventListener("error", () => {
    sincronizarEstadoVisual(false);
    mostrarToast("No se encontró el archivo de audio en la carpeta musica/.");
  });

  progressEl.addEventListener("input", () => {
    arrastrandoProgreso = true;
    const pct = Number(progressEl.value);
    progressEl.style.setProperty("--progress", `${pct}%`);
    if (audio.duration && currentTimeEl) {
      currentTimeEl.textContent = formatearTiempo((pct / 100) * audio.duration);
    }
  });

  progressEl.addEventListener("change", () => {
    if (audio.duration) {
      const pct = Number(progressEl.value);
      audio.currentTime = (pct / 100) * audio.duration;
    }
    arrastrandoProgreso = false;
  });

  cargarCancion(0, false);
}

/* ==========================================================================
   INICIALIZACIÓN GENERAL Y EVENTOS
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  // Banner de modo prueba
  const debugBanner = document.getElementById("debug-banner");
  const resetStorageBtn = document.getElementById("reset-storage-btn");
  if (ES_MODO_PRUEBA && debugBanner) {
    debugBanner.classList.remove("hidden");
  }

  if (resetStorageBtn) {
    resetStorageBtn.addEventListener("click", () => {
      diasAbiertos = new Set();
      guardarDiasAbiertos(diasAbiertos);
      renderizarCalendario();
      mostrarToast("Progreso reiniciado");
    });
  }

  // Render inicial
  renderizarCalendario();
  renderizarPoemas();
  inicializarMusica();
  actualizarContador();
  setInterval(actualizarContador, 1000);

  // Eventos del modal de día
  closeDayModalBtn?.addEventListener("click", () => cerrarModal(dayModal));
  dayModal?.addEventListener("click", (e) => {
    if (e.target === dayModal) cerrarModal(dayModal);
  });

  // Eventos del modal de poemas
  const poemPrevBtn = document.getElementById("poem-prev-btn");
  const poemNextBtn = document.getElementById("poem-next-btn");

  openPoemsBtn?.addEventListener("click", () => {
    renderizarPoemas();
    poemsModal?.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  });

  poemPrevBtn?.addEventListener("click", () => {
    if (POEMAS.length === 0) return;
    poemaActivoIndex = (poemaActivoIndex - 1 + POEMAS.length) % POEMAS.length;
    renderizarPoemas();
  });

  poemNextBtn?.addEventListener("click", () => {
    if (POEMAS.length === 0) return;
    poemaActivoIndex = (poemaActivoIndex + 1) % POEMAS.length;
    renderizarPoemas();
  });

  closePoemsModalBtn?.addEventListener("click", () => cerrarModal(poemsModal));
  poemsModal?.addEventListener("click", (e) => {
    if (e.target === poemsModal) cerrarModal(poemsModal);
  });

  // Cerrar modales con la tecla Escape
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (dayModal && !dayModal.classList.contains("hidden")) {
      cerrarModal(dayModal);
    }
    if (poemsModal && !poemsModal.classList.contains("hidden")) {
      cerrarModal(poemsModal);
    }
  });
});
