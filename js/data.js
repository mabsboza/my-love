/* ==========================================================
   TODO EL CONTENIDO DE LA WEB VIVE AQUÍ
   Cambia textos, fechas y fotos sin tocar nada más.
   Las fotos van en la carpeta /fotos  (ej: "fotos/primera-cita.jpg")
   Si "foto" está vacío, se muestra un marco de ejemplo.
   ========================================================== */

const DATA = {
  ella: "Reyna",
  el: "Marcos",
  // El día que empezaron a ser novios (el contador cuenta desde aquí)
  inicio: { anio: 2011, mes: 3, dia: 15, hora: 0, minuto: 0 },
  conocidos: 2007,             // año en que se conocieron en el colegio
  heroFecha: "amigos 2007 · novios 2011 · para siempre",
  cancion: "",                 // ej: "musica/nuestra-cancion.mp3" (opcional)

  sobre: {
    titulo: "Para mi Reyna",
    subtitulo: "Ábrelo despacito…",
  },

  carta_inicio:
    "Este año no puedo llevarte a un restaurante elegante, " +
    "pero tengo algo que vale más: casi veinte años de recuerdos contigo. " +
    "Así que te construí un lugar donde vivan para siempre. Bienvenida a nuestra historia.",

  // ---------- LÍNEA DE TIEMPO (el hilo rojo) ----------
  capitulos: [
    {
      etiqueta: "Prólogo",
      fecha: "Mucho antes de todo",
      titulo: "Antes de conocernos",
      texto:
        "Una niña de flequillo y un niño con toga y una rosa en el pecho. " +
        "Ninguno de los dos lo sabía todavía, pero el hilo rojo ya los estaba esperando.",
      fotos: [
        { foto: "fotos/reyna-nina.jpg", pos: "50% 30%", pie: "Reyna" },
        { foto: "fotos/marcos-nino.jpg", pos: "50% 20%", pie: "Marcos" },
      ],
    },
    {
      fecha: "2007",
      titulo: "Dos amigos en el colegio",
      texto:
        "Nos conocimos en el colegio. Éramos solo amigos… o eso creíamos. " +
        "Ninguno de los dos sabía que el hilo rojo ya estaba atado.",
      foto: "fotos/mayo-2011.jpg", pos: "50% 25%",
      pie: "dos amigos",
    },
    {
      fecha: "Después del colegio",
      titulo: "El hilo se estiró",
      texto:
        "Terminamos la escuela y la vida nos llevó por caminos distintos. Nos distanciamos. " +
        "Pero el hilo rojo puede estirarse, enredarse… y nunca romperse. " +
        "Un día volvimos a encontrarnos, todavía como amigos.",
      foto: "fotos/marzo-2012.jpg", pos: "50% 40%",
      pie: "todavía amigos",
    },
    {
      fecha: "15 de marzo de 2011",
      titulo: "El día que fuimos 'nosotros'",
      texto:
        "Dejamos de ser amigos para ser novios. Ese día empezó la mejor decisión de mi vida, " +
        "y todavía la sigo tomando todos los días.",
      foto: "fotos/noche-flores.jpg", pos: "50% 45%",
      pie: "el comienzo de nosotros",
    },
    {
      fecha: "12 de diciembre",
      titulo: "Te elegí para siempre",
      texto:
        "La amiga del colegio, la novia de 2011, se convirtió en mi esposa. " +
        "Ese día prometí quererte toda la vida, y es la promesa más fácil que he cumplido.",
      foto: "fotos/boda.jpg", pos: "50% 40%",
      pie: "M & R, para siempre",
    },
    {
      fecha: "2020",
      titulo: "Nuestra casita",
      texto:
        "Llegamos a nuestra casita. No es grande ni perfecta, pero es nuestra, " +
        "y se volvió hogar desde el primer día porque tú estás en ella.",
      foto: "fotos/casita.jpg", formato: "ancho", pos: "60% 50%",
      pie: "nuestra casita amarilla",
    },
    {
      fecha: "Lo mejor de lo mejor",
      titulo: "La familia que hicimos",
      texto:
        "Gian y Andrea, que son lo mejor de los dos, y tres perros, porque el amor ya no nos cabía. " +
        "Una casa llena de ruido, de pelos y de risas. No la cambiaría por nada.",
      fotos: [
        { foto: "fotos/familia-casa.jpg", formato: "ancho", pos: "50% 55%", pie: "nuestra familia" },
        { foto: "fotos/perritos.jpg", formato: "alto", pos: "50% 45%", pie: "+ la manada" },
      ],
    },
    {
      fecha: "Hoy",
      titulo: "Y lo que falta por escribir…",
      texto:
        "Casi veinte años desde que te conocí y todavía me ganas el corazón cada día. " +
        "Lo mejor de nuestra historia aún no está escrito.",
      foto: "fotos/familia-navidad.jpg", formato: "ancho", pos: "50% 45%",
      pie: "los cuatro… continuará",
    },
  ],

  // ---------- CONSTELACIÓN: pequeños momentos ----------
  estrellas: [
    "Esos días en el colegio, cuando éramos solo amigos y no sabíamos nada.",
    "Los años en que estuvimos lejos y el hilo rojo nunca se soltó.",
    "El 15 de marzo de 2011.",
    "Verte el día de nuestra boda.",
    "La primera vez que tuve a Gian en mis brazos.",
    "La primera vez que tuve a Andrea en mis brazos.",
    "La primera noche en nuestra casita.",
    "Los tres perros recibiéndonos en la puerta como si volviéramos de la guerra.",
    "Las mañanas caóticas: niños, perros… y tú en medio de todo, sosteniéndolo.",
    "Cada noche que me duermo a tu lado.",
  ],

  // ---------- GALERÍA ----------
  galeria: [
    { foto: "fotos/noche-antorcha.jpg", pos: "50% 40%", pie: "nuestros primeros años" },
    { foto: "fotos/mascarillas.jpg", formato: "ancho", pie: "noches de spa en casa" },
    { foto: "fotos/selfie-bn.jpg", formato: "ancho", pie: "tú y yo" },
    { foto: "fotos/playa.jpg", formato: "ancho", pie: "contigo, cualquier lugar" },
    { foto: "fotos/esperando-andrea.jpg", formato: "alto", pos: "50% 20%", pie: "Andrea en camino" },
    { foto: "fotos/primer-abrazo.jpg", formato: "alto", pos: "50% 45%", pie: "hola, Andrea" },
    { foto: "fotos/dulce-espera.jpg", formato: "alto", pos: "50% 15%", pie: "dulce espera" },
    { foto: "fotos/mama.jpg", formato: "alto", pos: "50% 30%", pie: "Gian y mamá" },
  ],

  // ---------- FRASCO DE RAZONES ----------
  razones: [
    "Porque fuiste mi amiga antes de ser mi amor.",
    "Porque eres la mejor mamá que Gian y Andrea podrían tener.",
    "Porque convertiste una casa en un hogar.",
    "Porque tu risa arregla cualquier día malo.",
    "Porque me haces querer ser mejor persona.",
    "Porque contigo el silencio también es cómodo.",
    "Porque eres valiente incluso cuando tienes miedo.",
    "Porque hasta los perros saben que tú eres la que manda.",
    "Porque te conozco desde 2007 y sigues sorprendiéndome.",
    "Porque sostienes a toda la familia y casi nunca te lo agradezco lo suficiente.",
    "Porque eres mi casa.",
    "Porque cada mañana te vuelvo a elegir.",
    "Porque me miras como si fuera suficiente.",
    "Porque no te llamas Reyna por casualidad.",
    "Porque sigues siendo mi persona favorita.",
  ],

  // ---------- VALES DE AMOR (el regalo) ----------
  cupones: [
    { icono: "corona", titulo: "Un día de Reyna", detalle: "Tú mandas todo el día. Yo obedezco sin reclamar." },
    { icono: "cena", titulo: "Una cena hecha por mí", detalle: "Con velas, música y postre. Con Gian y Andrea ya dormidos." },
    { icono: "libro", titulo: "Una tarde solo para ti", detalle: "Yo me quedo con Gian, Andrea y los perros. Tú haces lo que quieras." },
    { icono: "masaje", titulo: "Un masaje sin apuro", detalle: "30 minutos. Sin pedir nada a cambio." },
    { icono: "sol", titulo: "Desayuno en la cama", detalle: "Válido cualquier domingo. Yo me encargo del caos." },
    { icono: "paseo", titulo: "Una cita como novios", detalle: "Solo tú y yo, como en 2011." },
  ],

  carta_final:
    "Reyna:\n\n" +
    "Hay cosas que uno no sabe que está viviendo hasta mucho después. En 2007 eras solo mi amiga del colegio, " +
    "y yo no tenía idea de que estaba conociendo a la persona más importante de mi vida.\n\n" +
    "Después la vida nos separó. Cada uno tomó su camino, y por un tiempo fuimos apenas un recuerdo el uno para el otro. " +
    "Pero el hilo rojo nunca se soltó. Se estiró todo lo que pudo… y un día nos volvió a poner frente a frente.\n\n" +
    "El 15 de marzo de 2011 dejé de ser tu amigo para empezar a ser tuyo. " +
    "Y un 12 de diciembre te prometí para siempre, sin saber lo corta que se iba a quedar esa palabra.\n\n" +
    "Desde entonces me lo has dado todo: una casita amarilla que se volvió hogar, tres perros que nos llenan la vida " +
    "de pelos y alegría, y a Gian y Andrea, lo mejor que hemos hecho juntos. Te he visto ser fuerte mil veces. " +
    "Te vi en ese hospital, agotada, y aun así sonriendo con nuestra hija en el pecho. " +
    "Y en cada uno de esos momentos me volví a enamorar de ti.\n\n" +
    "Este año no tengo para llevarte a un restaurante elegante ni para comprarte algo caro. " +
    "Y me dolió, no te voy a mentir. Pero sé que esto es solo una etapa: las cosas van a mejorar, " +
    "y te prometo que vendrán muchas cenas, escapadas y momentos especiales para los dos, más seguido de lo que imaginas. " +
    "Mientras tanto, te doy lo más valioso que tengo, lo que no se compra: todo lo que soy, y todo lo que hemos sido.\n\n" +
    "Si tuviera que empezar de nuevo, volvería a ese colegio, a esos años lejos, a cada día difícil… " +
    "solo por llegar otra vez a ti.\n\n" +
    "Gracias por ser mi amiga, mi novia, mi esposa y la mamá de Gian y Andrea. " +
    "Gracias por quedarte. Gracias por elegirme.\n\n" +
    "Te elijo hoy, mañana y todos los días que me queden.\n\n" +
    "Feliz aniversario, mi Reyna.",

  pregunta: "¿Seguimos escribiendo esta historia juntos?",
};
