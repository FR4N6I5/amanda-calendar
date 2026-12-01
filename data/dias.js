/*
  CONTENIDO DEL CALENDARIO
  ------------------------
  Edita este archivo (o usa editor.html para generarlo).

  Tipos disponibles para cada día:
    "carta"   -> una carta (usa "texto")
    "foto"    -> una foto (pon el archivo en /media y escribe la ruta en "archivo")
    "voz"     -> nota de voz (.mp3 / .m4a en /media)
    "cancion" -> canción: "enlace" de Spotify/YouTube o un .mp3 en "archivo"
    "video"   -> video (.mp4 en /media) o "enlace" de YouTube
    "vale"    -> un vale / cupón (ej. "Vale por un masaje")
    "plan"    -> un plan sorpresa

  Cada día se abre solo a las 00:00 del día que le toca (hora del teléfono de ella).
*/
window.CALENDARIO = {
  para: "Amanda",
  de: "Tu novio",
  anio: 2026,
  mes: 12, // diciembre
  dias: [
    { dia: 1,  tipo: "carta",   titulo: "Empieza la cuenta atrás", texto: "Amanda:\n\nHoy empieza diciembre y quería que cada mañana tuvieras algo mío esperándote. Son 24 puertitas, una por día, hasta Nochebuena.\n\nNo hagas trampa… aunque si la intentas, no vas a poder 😌\n\nTe quiero." },
    { dia: 2,  tipo: "foto",    titulo: "Tú y yo", texto: "Una de mis fotos favoritas de nosotros.", archivo: "" },
    { dia: 3,  tipo: "cancion", titulo: "Nuestra canción", texto: "Cada vez que la escucho pienso en ti.", enlace: "" },
    { dia: 4,  tipo: "vale",    titulo: "Vale por un desayuno en la cama", texto: "Canjeable cualquier domingo. Incluye café como te gusta." },
    { dia: 5,  tipo: "voz",     titulo: "Nota de voz", texto: "Dale play 🎧", archivo: "" },
    { dia: 6,  tipo: "carta",   titulo: "Lo que más me gusta de ti", texto: "Tu risa cuando algo te da muchísima gracia.\nCómo te emocionas con las cosas pequeñas.\nQue siempre sabes cuándo necesito un abrazo.\n\n(Y la lista sigue, pero no cabe aquí.)" },
    { dia: 7,  tipo: "plan",    titulo: "Un plan sorpresa", texto: "Este fin de semana guárdame una tarde. No preguntes nada. Solo ponte cómoda." },
    { dia: 8,  tipo: "foto",    titulo: "Nuestro primer recuerdo", texto: "¿Te acuerdas de este día?", archivo: "" },
    { dia: 9,  tipo: "carta",   titulo: "Escucha esto", texto: "Si hoy tienes un día difícil, recuerda: estoy contigo aunque no esté a tu lado." },
    { dia: 10, tipo: "vale",    titulo: "Vale por elegir la peli", texto: "Y no me quejo. Ni aunque sea la tercera vez que la vemos." },
    { dia: 11, tipo: "vale",    titulo: "Vale por un masaje", texto: "30 minutos. Sin prisas. Sin trampas." },
    { dia: 12, tipo: "cancion", titulo: "Una canción para hoy", texto: "Para escucharla con los ojos cerrados.", enlace: "" },
    { dia: 13, tipo: "video",   titulo: "Video del viaje", texto: "Para revivirlo.", archivo: "" },
    { dia: 14, tipo: "carta",   titulo: "Algo que nunca te he dicho", texto: "Escribe aquí algo que nunca le hayas dicho. ✍️" },
    { dia: 15, tipo: "foto",    titulo: "Mi foto favorita tuya", texto: "Sales preciosa. Como siempre.", archivo: "" },
    { dia: 16, tipo: "plan",    titulo: "Cita de chocolate caliente", texto: "Hoy (o cuando quieras) salimos por chocolate caliente y a ver luces de Navidad." },
    { dia: 17, tipo: "voz",     titulo: "Otra nota de voz", texto: "Porque sé que te gustan 😊", archivo: "" },
    { dia: 18, tipo: "vale",    titulo: "Vale por un 'tienes razón'", texto: "Úsalo con sabiduría. Solo hay uno." },
    { dia: 19, tipo: "carta",   titulo: "Nuestros planes para el próximo año", texto: "Lugares a los que quiero ir contigo:\n• \n• \n• " },
    { dia: 20, tipo: "foto",    titulo: "Nosotros, versión graciosa", texto: "No podía faltar.", archivo: "" },
    { dia: 21, tipo: "cancion", titulo: "Para bailar en la cocina", texto: "Ponla y ven.", enlace: "" },
    { dia: 22, tipo: "vale",    titulo: "Vale por un día sin celulares", texto: "Solo tú y yo, todo el día." },
    { dia: 23, tipo: "carta",   titulo: "Mañana es el gran día", texto: "Ya casi. Gracias por abrir cada puertita conmigo.\n\nMañana, la última." },
    { dia: 24, tipo: "carta",   titulo: "El gran día", texto: "Feliz Nochebuena, Amanda.\n\nEste calendario fue mi forma de decirte, 24 veces, lo mucho que te quiero.\n\nY no se acaba aquí. ❤️" }
  ]
};
