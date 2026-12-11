/* ==========================================================
   TODO EL CONTENIDO DE LA WEB VIVE AQUÍ
   Cambia textos, fechas y fotos sin tocar nada más.
   Las fotos van en la carpeta /fotos  (ej: "fotos/primera-cita.jpg")
   Si "foto" está vacío, se muestra un marco de ejemplo.
   ========================================================== */

const DATA = {
  ella: "Mi amor",            // su nombre o como le dices
  el: "Tu esposo",             // tu nombre
  // Fecha en que empezó todo (año, mes, día, hora). Mes en número normal (12 = diciembre)
  inicio: { anio: 2018, mes: 12, dia: 12, hora: 20, minuto: 0 },
  fechaBoda: "12 · 12 · 2020", // texto libre que se muestra en la portada
  cancion: "",                 // ej: "musica/nuestra-cancion.mp3" (opcional)

  sobre: {
    titulo: "Para ti",
    subtitulo: "Ábrelo despacito…",
  },

  carta_inicio:
    "No tengo para llevarte a un restaurante elegante este año, " +
    "pero tengo algo que vale más: cada recuerdo que hemos construido juntos. " +
    "Así que te hice un lugar donde vivan para siempre. Bienvenida a nuestra historia.",

  // ---------- LÍNEA DE TIEMPO (el hilo rojo) ----------
  capitulos: [
    {
      fecha: "Mes, 2018",
      titulo: "El día que te vi por primera vez",
      texto:
        "Aquí va cómo se conocieron. El lugar, lo que llevaba puesto, lo primero que pensaste. " +
        "Los detalles pequeños son los que más emocionan.",
      foto: "",
      pie: "donde todo empezó",
    },
    {
      fecha: "Mes, 2018",
      titulo: "Nuestra primera cita",
      texto:
        "¿A dónde fueron? ¿Qué salió mal (o perfecto)? ¿Quién estaba más nervioso? " +
        "Una anécdota graciosa aquí funciona increíble.",
      foto: "",
      pie: "nervios y mariposas",
    },
    {
      fecha: "Mes, 2019",
      titulo: "El primer 'te amo'",
      texto:
        "El momento en que alguno de los dos lo dijo. Dónde estaban y qué respondió el otro.",
      foto: "",
      pie: "tres palabras",
    },
    {
      fecha: "Mes, 2019",
      titulo: "Nuestro primer viaje",
      texto:
        "Un viaje, una aventura o incluso una escapada de un día que los marcó.",
      foto: "",
      pie: "contigo, cualquier lugar",
    },
    {
      fecha: "12 · 12 · 2020",
      titulo: "El día que dijimos 'sí'",
      texto:
        "La boda. Lo que sentiste al verla. Una frase de los votos, si la recuerdas.",
      foto: "",
      pie: "para siempre empezó aquí",
    },
    {
      fecha: "Hoy",
      titulo: "Y lo que falta por escribir…",
      texto:
        "Todo lo que han superado juntos y todo lo que sueñas para lo que viene.",
      foto: "",
      pie: "continuará",
    },
  ],

  // ---------- CONSTELACIÓN: pequeños momentos ----------
  // Cada estrella es un recuerdo corto. Ideal: 10 estrellas.
  estrellas: [
    "Esa vez que nos reímos tanto que nos dolió la panza.",
    "La primera canción que dedicamos.",
    "Tu cara cuando probaste mi comida por primera vez.",
    "Ese abrazo en el aeropuerto / terminal / estación.",
    "La noche que hablamos hasta que salió el sol.",
    "Nuestro chiste interno que nadie más entiende.",
    "Cuando me cuidaste estando enfermo.",
    "El día que adoptamos / compramos / armamos algo juntos.",
    "Ese baile en la cocina sin música.",
    "La primera vez que dijimos 'nuestra casa'.",
  ],

  // ---------- GALERÍA ----------
  galeria: [
    { foto: "", pie: "nosotros" },
    { foto: "", pie: "ese verano" },
    { foto: "", pie: "tu sonrisa" },
    { foto: "", pie: "la boda" },
    { foto: "", pie: "domingo cualquiera" },
    { foto: "", pie: "aventuras" },
    { foto: "", pie: "mi lugar favorito: tú" },
    { foto: "", pie: "juntos" },
  ],

  // ---------- FRASCO DE RAZONES ----------
  razones: [
    "Porque tu risa arregla cualquier día malo.",
    "Porque me haces querer ser mejor persona.",
    "Porque contigo el silencio también es cómodo.",
    "Porque te acuerdas de los detalles que yo olvido.",
    "Porque eres valiente incluso cuando tienes miedo.",
    "Porque bailas horrible y con todo el corazón.",
    "Porque eres mi casa.",
    "Porque cada mañana te vuelvo a elegir.",
    "Porque me miras como si fuera suficiente.",
    "Porque sigues siendo mi persona favorita.",
  ],

  // ---------- CUPONES DE AMOR (el regalo) ----------
  cupones: [
    { icono: "cena", titulo: "Una cena hecha por mí", detalle: "Con velas, música y postre incluido." },
    { icono: "masaje", titulo: "Un masaje sin apuro", detalle: "30 minutos. Sin pedir nada a cambio." },
    { icono: "peli", titulo: "Noche de película", detalle: "Tú eliges. Sin quejas. Con cabritas." },
    { icono: "sol", titulo: "Desayuno en la cama", detalle: "Válido cualquier domingo." },
    { icono: "platos", titulo: "Libre de platos", detalle: "Una semana entera. Yo me encargo." },
    { icono: "paseo", titulo: "Una cita sorpresa", detalle: "Gratis, pero planeada con mucho amor." },
  ],

  carta_final:
    "Mi amor:\n\n" +
    "Si llegaste hasta aquí, ya sabes lo que quiero decirte. " +
    "Que no cambiaría ni un solo día, ni siquiera los difíciles, porque todos me trajeron a ti.\n\n" +
    "Este año no hay restaurante ni regalo caro, pero hay algo que nunca me va a faltar para darte: " +
    "todo lo que soy.\n\n" +
    "Gracias por elegirme. Yo te elijo hoy, mañana y todos los días que vengan.\n\n" +
    "Feliz aniversario.",

  pregunta: "¿Seguimos escribiendo esta historia juntos?",
};
