// ============================================================
// FURBO - Pool de eventos de drama / narrativa
// ============================================================
//
// Tono: realista y contenido (documental deportivo), no telenovela.
// Cada evento se elige una sola vez por carrera (se trackea por id).
// effects válidos por choice:
//   ovrChange            -> número, típico -3 a +3
//   moraleChange          -> número, -15 a +15 (relación con el club/vestuario)
//   minutesModifier        -> % de cambio en minutos jugados esa temporada (ej. -10, +5)
//   offerChanceModifier    -> % de cambio en probabilidad de recibir ofertas ese año
// ============================================================

const DRAMA_EVENTS = [
  // ---------- VESTUARIO ----------
  {
    id: "vestuario_titular_veterano",
    category: "vestuario",
    minAge: 17,
    maxAge: 24,
    title: "El titular no te deja espacio",
    narrative:
      "El jugador que ocupa tu puesto lleva seis años en el club y no está dispuesto a ceder minutos fácilmente. En los entrenamientos empezás a notar comentarios ásperos cuando cometés un error.",
    choices: [
      {
        text: "Hablarlo en privado con él, de jugador a jugador",
        effects: { moraleChange: 6, minutesModifier: 0 },
        outcomeText: "La charla baja la tensión. No te regala minutos, pero el ambiente en los entrenamientos mejora.",
      },
      {
        text: "Ignorarlo y dejar que el rendimiento hable",
        effects: { ovrChange: 1, moraleChange: -3 },
        outcomeText: "Te concentrás en mejorar. El roce sigue latente pero no te distrae del trabajo diario.",
      },
      {
        text: "Responderle delante del grupo",
        effects: { moraleChange: -10, minutesModifier: -8 },
        outcomeText: "El DT se entera de la tensión y prefiere evitar riesgos con la formación durante un tiempo.",
      },
    ],
  },
  {
    id: "vestuario_credito_gol",
    category: "vestuario",
    minAge: 16,
    maxAge: 40,
    title: "Un compañero se atribuye una asistencia que no fue suya",
    narrative:
      "En la rueda de prensa post-partido, un compañero cuenta una versión de la jugada del gol que te deja afuera de la ecuación. Las redes sociales del club repiten esa versión.",
    choices: [
      {
        text: "Aclararlo públicamente en tus redes",
        effects: { moraleChange: -4, offerChanceModifier: 3 },
        outcomeText: "Ganás algo de visibilidad propia, pero el compañero lo toma como una jugada sucia.",
      },
      {
        text: "Dejarlo pasar, el cuerpo técnico sabe la verdad",
        effects: { moraleChange: 4 },
        outcomeText: "El DT valora tu perfil bajo. Internamente, el crédito queda claro igual.",
      },
    ],
  },
  {
    id: "vestuario_novato_prueba",
    category: "vestuario",
    minAge: 16,
    maxAge: 19,
    title: "El grupo te pone a prueba",
    narrative:
      "Como el más joven del plantel, te tocan las tareas menos deseadas: cargar los conos, pagar el desayuno del grupo. Algunos lo ven como parte de la cultura del vestuario, otros como abuso.",
    choices: [
      {
        text: "Aceptarlo con buena onda",
        effects: { moraleChange: 8 },
        outcomeText: "El grupo te empieza a integrar más rápido. Ganás confianza dentro del vestuario.",
      },
      {
        text: "Poner un límite con respeto",
        effects: { moraleChange: -2, ovrChange: 1 },
        outcomeText: "Un par de jugadores lo respetan, otros tardan más en acercarse. Vos te sentís más firme.",
      },
    ],
  },

  // ---------- DT / CUERPO TÉCNICO ----------
  {
    id: "dt_banco_inesperado",
    category: "dt",
    minAge: 17,
    maxAge: 34,
    title: "Te dejan afuera sin explicación",
    narrative:
      "Después de tres partidos como titular, el DT te manda al banco sin dar demasiadas razones. El cuerpo técnico habla de \"decisión táctica\".",
    choices: [
      {
        text: "Pedir una reunión para entender la decisión",
        effects: { moraleChange: 5 },
        outcomeText: "El DT valora la madurez de la charla, aunque no cambia la decisión de inmediato.",
      },
      {
        text: "Redoblar el esfuerzo en cada entrenamiento sin decir nada",
        effects: { ovrChange: 1, minutesModifier: 5 },
        outcomeText: "Tu nivel en los entrenamientos empieza a ser difícil de ignorar.",
      },
      {
        text: "Quejarte con un periodista conocido",
        effects: { moraleChange: -12, minutesModifier: -10 },
        outcomeText: "La nota sale publicada. El DT lo toma como una falta de respeto interna.",
      },
    ],
  },
  {
    id: "dt_cambio_tactico",
    category: "dt",
    minAge: 18,
    maxAge: 36,
    title: "El DT te pide jugar en una posición que no es la tuya",
    narrative:
      "Por necesidad táctica, el entrenador te pide adaptarte a un rol distinto al que jugás habitualmente durante varias semanas.",
    choices: [
      {
        text: "Aceptar y estudiar el rol a fondo",
        effects: { ovrChange: 1, moraleChange: 6 },
        outcomeText: "Ganás versatilidad y el cuerpo técnico lo valora como un gesto de compromiso.",
      },
      {
        text: "Aceptar pero sin convicción",
        effects: { ovrChange: -1, minutesModifier: -5 },
        outcomeText: "El rendimiento en la posición nueva es flojo y eso afecta tu lugar en el equipo.",
      },
    ],
  },

  // ---------- PRENSA / MEDIOS ----------
  {
    id: "prensa_comparacion_incomoda",
    category: "prensa",
    minAge: 17,
    maxAge: 30,
    title: "Te comparan con una figura histórica del club",
    narrative:
      "Un periodista te pregunta directamente si te sentís \"el nuevo\" ídolo del club, buscando una frase polémica para el título.",
    choices: [
      {
        text: "Responder con humildad y bajar el tema",
        effects: { moraleChange: 5 },
        outcomeText: "La nota sale tranquila. El club aprecia el manejo mediático.",
      },
      {
        text: "Aceptar la comparación con confianza",
        effects: { offerChanceModifier: 5, moraleChange: -3 },
        outcomeText: "Ganás notoriedad, pero algunos compañeros más veteranos lo notan con recelo.",
      },
    ],
  },
  {
    id: "prensa_critica_dura",
    category: "prensa",
    minAge: 16,
    maxAge: 40,
    title: "Una columna deportiva cuestiona tu nivel",
    narrative:
      "Después de un par de partidos flojos, un columnista escribe que \"no está a la altura\" del club. La nota circula bastante en redes.",
    choices: [
      {
        text: "No leer nada más sobre el tema y enfocarte en el próximo partido",
        effects: { ovrChange: 1 },
        outcomeText: "El siguiente partido te encuentra con la cabeza despejada.",
      },
      {
        text: "Responder indirectamente en una entrevista",
        effects: { moraleChange: -3, offerChanceModifier: 2 },
        outcomeText: "La frase genera repercusión, pero también presión extra para el próximo partido.",
      },
    ],
  },

  // ---------- FAMILIA / VIDA PERSONAL ----------
  {
    id: "familia_mudanza",
    category: "familia",
    minAge: 16,
    maxAge: 19,
    title: "La distancia con tu familia empieza a pesar",
    narrative:
      "Llevás varios meses lejos de tu ciudad natal, viviendo en la pensión del club. Las llamadas a tu familia se hacen más largas y más difíciles de cortar.",
    choices: [
      {
        text: "Pedir unos días para viajar y visitarlos",
        effects: { moraleChange: 8, minutesModifier: -3 },
        outcomeText: "Volvés con la cabeza más tranquila, aunque te perdés algo de continuidad en la cancha.",
      },
      {
        text: "Quedarte y enfocarte de lleno en la pretemporada",
        effects: { ovrChange: 1, moraleChange: -4 },
        outcomeText: "El rendimiento mejora, pero la distancia emocional con tu familia crece un poco.",
      },
    ],
  },
  {
    id: "familia_expectativas",
    category: "familia",
    minAge: 16,
    maxAge: 22,
    title: "Tu familia depende económicamente de tu carrera",
    narrative:
      "Empezás a notar que las decisiones sobre tu carrera ya no son solo tuyas: tu familia tiene expectativas puestas en cada paso que das.",
    choices: [
      {
        text: "Hablar claro con ellos sobre los tiempos reales de una carrera",
        effects: { moraleChange: 6 },
        outcomeText: "La conversación es incómoda pero necesaria. El vínculo se vuelve más honesto.",
      },
      {
        text: "Evitar el tema y seguir enfocado en el club",
        effects: { moraleChange: -5, ovrChange: 1 },
        outcomeText: "Rendís bien en la cancha, pero la tensión familiar queda sin resolver.",
      },
    ],
  },

  // ---------- RIVALIDAD ----------
  {
    id: "rivalidad_clasico",
    category: "rival",
    minAge: 17,
    maxAge: 36,
    title: "Un rival directo te provoca antes del clásico",
    narrative:
      "En una nota previa al partido más importante del año, un jugador del equipo rival te menciona directamente con un comentario picante.",
    choices: [
      {
        text: "Responder con otra frase filosa",
        effects: { offerChanceModifier: 3, minutesModifier: 0 },
        outcomeText: "La previa se calienta. La presión extra puede jugar a favor o en contra el día del partido.",
      },
      {
        text: "No entrar en el juego mediático",
        effects: { moraleChange: 4 },
        outcomeText: "El cuerpo técnico valora que no te desenfoques del partido.",
      },
    ],
  },
  {
    id: "rivalidad_mismo_puesto_seleccion",
    category: "rival",
    minAge: 19,
    maxAge: 32,
    title: "Compartís posición con otro candidato a la selección",
    narrative:
      "Otro jugador de tu misma posición viene siendo mencionado como titular en la selección. La prensa empieza a instalar la comparación entre ustedes dos.",
    choices: [
      {
        text: "Usarlo como motivación extra en los entrenamientos",
        effects: { ovrChange: 2 },
        outcomeText: "La comparación te empuja a un nivel más alto de exigencia personal.",
      },
      {
        text: "Restarle importancia públicamente",
        effects: { moraleChange: 3 },
        outcomeText: "Bajás la tensión mediática, aunque puertas adentro la competencia sigue firme.",
      },
    ],
  },

  // ---------- LESIÓN ----------
  {
    id: "lesion_jugar_dolor",
    category: "lesion",
    minAge: 18,
    maxAge: 38,
    title: "Arrastrás una molestia física antes de un partido clave",
    narrative:
      "El fisioterapeuta te dice que podés jugar, pero que hay riesgo de agravar la lesión. El partido es importante para el equipo.",
    choices: [
      {
        text: "Jugar igual, apretando los dientes",
        effects: { ovrChange: -2, minutesModifier: 5, moraleChange: 5 },
        outcomeText: "El gesto es valorado por el plantel, pero la molestia empeora un poco.",
      },
      {
        text: "Priorizar la recuperación y quedarte afuera",
        effects: { moraleChange: -3, ovrChange: 1 },
        outcomeText: "Te perdés el partido, pero volvés semanas después en mejores condiciones.",
      },
    ],
  },
  {
    id: "lesion_recaida",
    category: "lesion",
    minAge: 20,
    maxAge: 38,
    title: "Sentís una molestia parecida a una lesión anterior",
    narrative:
      "En pleno entrenamiento notás una sensación similar a una lesión que ya tuviste. El cuerpo médico te pide decidir rápido si parar o seguir.",
    choices: [
      {
        text: "Parar de inmediato y hacerte estudios",
        effects: { minutesModifier: -8, moraleChange: 4 },
        outcomeText: "Los estudios salen bien. La precaución te deja afuera un tiempo pero sin secuelas.",
      },
      {
        text: "Seguir entrenando, capaz no es nada",
        effects: { ovrChange: -3, minutesModifier: -15 },
        outcomeText: "La molestia se convierte en una lesión real que te saca varias semanas.",
      },
    ],
  },

  // ---------- CONTRATO / FUTURO ----------
  {
    id: "contrato_oferta_interna",
    category: "contrato",
    minAge: 20,
    maxAge: 34,
    title: "El club te ofrece renovar por debajo de lo que esperabas",
    narrative:
      "La dirigencia te acerca una propuesta de renovación con condiciones más bajas de las que imaginabas para tu nivel actual.",
    choices: [
      {
        text: "Negociar con calma antes de responder",
        effects: { moraleChange: 3, offerChanceModifier: 2 },
        outcomeText: "Ganás algo de margen y el club entiende que tenés otras opciones sobre la mesa.",
      },
      {
        text: "Rechazarla de forma tajante",
        effects: { moraleChange: -8, offerChanceModifier: 5 },
        outcomeText: "La relación con la dirigencia se tensa, pero tu nombre empieza a sonar en otros lados.",
      },
    ],
  },
  {
    id: "contrato_rumor_venta",
    category: "contrato",
    minAge: 18,
    maxAge: 34,
    title: "Un rumor de venta llega antes que la oferta formal",
    narrative:
      "La prensa asegura que el club ya negocia tu salida, aunque nadie del cuerpo técnico te dijo nada al respecto todavía.",
    choices: [
      {
        text: "Pedir una reunión directa con la dirigencia",
        effects: { moraleChange: 5 },
        outcomeText: "Te confirman (o descartan) la situación de primera mano, sin quedarte con la duda.",
      },
      {
        text: "Dejar que la situación se resuelva sola",
        effects: { moraleChange: -4, offerChanceModifier: 3 },
        outcomeText: "La incertidumbre pesa un poco en tu cabeza, aunque el interés de otros clubes crece.",
      },
    ],
  },
];
