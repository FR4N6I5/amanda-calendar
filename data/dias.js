/*
  CONTENIDO DEL CALENDARIO
  ------------------------
  Edita este archivo (o usa editor.html para generarlo).

  Tipos disponibles para cada día:
    "carta"   -> una carta (usa "texto"; opcional "imagen" y "enlace" al final)
    "foto"    -> una foto (pon el archivo en /media y escribe la ruta en "archivo")
    "voz"     -> nota de voz (.mp3 / .m4a en /media)
    "cancion" -> canción: "enlace" de Spotify/YouTube o un .mp3 en "archivo"
    "video"   -> video (.mp4 en /media) o "enlace" de YouTube
    "vale"    -> un vale / cupón (ej. "Vale por un masaje")
    "plan"    -> un plan sorpresa
    "experiencia" -> abre una página especial (ej. dia3.html) con un botón

  Son 31 días (1–31 de diciembre). Cada día se abre solo a las 00:00 del día que le toca (hora del teléfono de ella).
*/
window.CALENDARIO = {
  para: "Amanda",
  de: "Francis",
  anio: 2026,
  mes: 12, // diciembre
  dias: [
    { dia: 1,  tipo: "carta",   titulo: "¡Primer Día!", texto: "Como ya sabes, amor, hoy empieza diciembre. Quizás no lo sabías hasta ahora, pero he de confesar que este siempre ha sido mi mes favorito del año.\n\nY es que, ¿cómo poder odiarlo, si siempre está cargado de momentos bonitos?\n\nEs el mes que une a mi familia, que nos trae la Navidad, que nos trae las fiestas de Año Nuevo...\n\nPero he de reconocer, amor, que este es diferente. Este diciembre trae algo único que ninguno antes había traído: ¡en este diciembre vamos a cumplir un año de habernos reencontrado!\n\nEs por eso que quiero recordarte cada día lo agradecido que estoy de que estés en mi vida, y agradecerte por todas las cosas que me has enseñado, ya que entre todas ellas… ¡me has enseñado lo que es el amor!\n\nGracias ❤️" },
    { dia: 2,  tipo: "carta",   titulo: "Día 2 ❤️", texto: "Quería aprovechar esta cartita para recordarte algo que quizás no te digo tantas veces como debería:\n\nEres el amor de mi vida, Amanda.\n\n¡Y te amo mucho! ❤️\n\nEres una persona increíble y quiero que nunca dudes de lo mucho que significas para mí.\n\nOjalá pudieras verte con mis ojos por un momento para que entendieras lo especial que eres para mí.\n\n¡Que esta canción te sirva para tener una pequeña idea!\n\nForever yours,\n\nFrancis", imagen: "media/dia2-sparks.jpg", enlace: "https://open.spotify.com/track/7D0RhFcb3CrfPuTJ0obrod" },
    { dia: 3,  tipo: "experiencia", titulo: "Día 3 🧩", texto: "Hoy te toca armar un recuerdo nuestro, pieza por pieza.\n\nCuando lo termines… hay una sorpresa esperándote ❤️", archivo: "dia3.html", boton: "Empezar el rompecabezas 🧩" ,
      carta: { titulo: "Para ti 💌", texto: "¡Sabía que ibas a conseguirlo!\n\nBuen trabajo, princesa hermosa…\n\nTengo que confesar que había dos cosas sobre el puzzle que me recordaban a ti todo el tiempo…\n\nCada pieza es un recuerdo de la suerte que tengo de tenerte en mi vida.\n\nY la otra esss… lo bien que nos vemos juntos.\n\n¡Qué pareja tan guapa hacemos! ❤️\n\n¿Qué te parece si seguimos siendo una por el resto de nuestras vidas?\n\n¿Te parece una buena idea?\n\n¡Muero por saberrr!\n\nFrancis ❤️", imagen: "assets/dia3-foto.jpg", requiere: "amanda-dia3-rompecabezas-v1-8x6", campo: "completo" } },
    { dia: 4,  tipo: "experiencia", titulo: "Día 4 🎀", texto: "Alguien muy pequeñito te está buscando para hacerte unas preguntas MUY importantes…\n\n¿Le abres la puerta? 🥺", archivo: "dia4.html", boton: "Abrir la puerta 🚪" ,
      carta: { titulo: "Para ti 💌", texto: "Princesa,\n\nEspero que nunca olvides lo especial que eres para mí. Me encanta hacerte sonreír, sorprenderte y encontrar pequeñas maneras de recordarte cuánto te quiero, ¡como esta, jaja!\n\nNo puedo esperar a tener una vida contigo que esté llena de sorpresas y yo poder estar ahí para ver tus reacciones.\n\nTe amo muchísimo, mi amor. ❤️\n\nForever yours,\n\nFrancis", requiere: "amanda-dia4", campo: "final" } },
    { dia: 5,  tipo: "experiencia", titulo: "Día 5 🌷", texto: "Alma te espera en un jardín muy especial… ¡y necesita tu ayuda!", archivo: "dia5.html", boton: "Entrar al jardín 🌷",
      carta: { titulo: "Para ti 🌷", texto: "¡Hola, princesa!\n\n¿Te acuerdas de ese último día en Madeira?\n\nEntre tantos colores y tantas flores, tú eras la más bella.\n\nHoy quise construirte un jardín. No es nada comparado con el que vamos a tener algún día en nuestra casa, en nuestro hogar.\n\nPero es algo para que vayas entendiendo cómo funcionan las flores.\n\nY es que, aunque no lo creas, tú y ellas tienen mucho en común.\n\nAmbas necesitan mucho cariño, cuidado y luz.\n\nSolo de esta forma puedes verlas florecer.\n\nY créeme, que he estado ahí…\n\nUna vez florecen, no hay nada en el mundo más hermoso que ellas. No hay nada como tú.\n\nGracias por ser la flor más hermosa de mi jardín.\n\nTe amo muchísimo.\n\nFrancis", imagen: "assets/dia5-foto.jpg", requiere: "amanda-dia5-v2" } },
    { dia: 6,  tipo: "experiencia", titulo: "Día 6 🎵", texto: "Esta noche hay una sorpresa para ti en el teatro del castillo… 🎭", archivo: "dia6.html", boton: "Entrar al teatro 🎭" },
    { dia: 7,  tipo: "experiencia", titulo: "Día 7 🎲", texto: "Nuestro 2026 cabe en un tablero… ¿te subes? 🎩", archivo: "dia7.html", boton: "Entrar al tablero 🎲" },
    { dia: 8,  tipo: "experiencia", titulo: "Día 8 🎡", texto: "Diez premios, tres intentos… ¿te atreves? 🍀", archivo: "dia8.html", boton: "Girar la ruleta 🎡",
      carta: { vale: true, requiere: "amanda-dia8",
        // los 3 cupones que le salieron a Amanda (el de tragos cambiado por skincare, pedido de Francis)
        fijos: [
          { emo: "🧴", tit: "Una noche de skincare", txt: "Mascarillas, cremitas and friends… 🧖‍♀️✨" },
          { emo: "💌", tit: "Una cita sorpresa", txt: "La planeo yo de principio a fin. Tú solo tienes que aparecer guapa (eso ya lo tienes)." },
          { emo: "🍿", tit: "Un domingo de Netflix & Chill", txt: "Mantita, palomitas y la serie que tú quieras. Sin planes, sin prisas, solo nosotros." }
        ] } },
    { dia: 9,  tipo: "carta",   titulo: "Un año después ❤️", texto: "Diciembre 8, 2025…\n\nAcabo de aterrizar en Madrid. No sé en qué momento decidí hacer este viaje, pero aquí estoy… a 5000 millas de casa, con mucho frío y un corazón que no sabe cómo sentirse por el hecho de que te va a ver mañana…\n\nSinceramente, espero que esto funcione. Llevo meses haciendo las cosas bien y preparándome para ser mi mejor versión… Se puede decir que eres mi último tren, de cierta manera, Amanda… y en el fondo sé que no quiero perdérmelo…\n\nDiciembre 8, 2026:\n\nUn año después… y aún me sigo sintiendo de la misma manera con algunas cosas que tienen que ver contigo…\n\nEs increíble que el tiempo no me permita pensar en ti y no ponerme feliz… En este año han sido tantos los momentos felices que sería imposible etiquetarlos con un número…\n\nEspero que el próximo año sea aún mejor y esté lleno de momentos como esos…\n\nForever yours,\n\nFrancis" },
    { dia: 10, tipo: "experiencia", titulo: "Día 10 🔤", texto: "Hay un premio escondido detrás de una palabra secreta… ¿la adivinas? 🔒", archivo: "dia10.html", boton: "Adivinar la palabra 🔤",
      carta: { tipo: "vale", titulo: "👑 Cupón para un día entero de lo que tú quieras", texto: "Un vale a todo: durante un día completo, lo que tú digas lo vamos a hacer… así que escoge bien tus planes, princesa.\n\nVálido a partir del 22/01/2027", requiere: "amanda-dia10", campo: "final" } },
    { dia: 11, tipo: "experiencia", titulo: "Día 11 💭", texto: "Tres pequeños retos para descubrir cuánto recuerdas de nuestra historia… ¿te atreves? ❤️", archivo: "dia11.html", boton: "Comenzar aventura ❤️",
      carta: { titulo: "Para ti 💌", texto: "Siempre voy a estar muy agradecido con la vida por ponerte en mi camino…\n\nGracias a ella y a Dios tengo una persona tan linda a mi lado…\n\nCruzo los dedos para que nunca cambie…\n\nForever yours,\n\nFrancis", imagen: "assets/d11/final.jpg", requiere: "amanda-dia11", campo: "final" } },
    { dia: 12, tipo: "cancion", titulo: "Una canción para hoy", texto: "Para escucharla con los ojos cerrados.", enlace: "" },
    { dia: 13, tipo: "experiencia", titulo: "Día 13 ✨", texto: "Esta noche el cielo tiene algo para ti… ¿lo descubres? 🌙", archivo: "dia13.html", boton: "Mirar las estrellas ✨" },
    { dia: 14, tipo: "experiencia", titulo: "Día 14 🎳", texto: "Esta noche toca bolos en la pista 13… ¿cuánto conoces a tu novio? 🎳", archivo: "dia14.html", boton: "Entrar a la bolera 🎳" },
    { dia: 15, tipo: "experiencia", titulo: "Día 15 🎨", texto: "Hoy el estudio es tuyo… ¿te animas a pintar? 🖌️", archivo: "dia15.html", boton: "Entrar al estudio 🎨",
      carta: { pintura: true, requiere: "amanda-dia15", titulo: "Tu cuadro 🖼️", texto: "Pintado por Amanda ❤️" } },
    { dia: 16, tipo: "experiencia", titulo: "Día 16 🌊", texto: "Algo llegó a la orilla esta mañana… 🍾", archivo: "dia16.html", boton: "Ir a la playa 🌊",
      carta: { titulo: "Para mi Amanda 💌", texto: "Si el mar te pudo entregar esta carta, ¿por qué no te puede traer conmigo también?\n\nSolo Dios sabe lo mucho que te extraño y la falta que me hace sentirte en mis brazos…\n\nTe pienso todo el tiempo, Amanda. Y aunque me preguntaras cuántas veces al día, no sabría decirte… quizás te diría que una vez, porque viniste y nunca te fuiste.\n\nForever yours,\n\nFrancis", requiere: "amanda-dia16", campo: "final" } },
    { dia: 17, tipo: "experiencia", titulo: "Día 17 ⏳", texto: "Alma ha encontrado algo muy raro en el sótano del castillo… y necesita tu ayuda. ⏳", archivo: "dia17.html", boton: "Encender la máquina ⚡",
      carta: { deseos: true, requiere: "amanda-dia17", titulo: "Nuestro futuro ⏳", texto: "Certificado oficial de la máquina del tiempo.\n\nLas 3 cosas que Amanda más quiere vivir con Francis:", cierre: "Firmado: Amanda & Francis ❤️", imagen: "assets/dia17-pasado.jpg" } },
    { dia: 18, tipo: "experiencia", titulo: "Día 18 ✈️", texto: "Hoy toca un viaje… el nuestro. ¿Te subes? 🌍", archivo: "dia18.html", boton: "Despegar ✈️" },
    { dia: 19, tipo: "experiencia", titulo: "Día 19 📷", texto: "Hay una cámara esperándote con un carrete de 5 fotos… ¿las revelamos? 📸", archivo: "dia19.html", boton: "Revelar el carrete 📷",
      carta: { titulo: "Nuestro carrete 📷", texto: "Gracias a una personita muy especial, mi galería está llena de fotos hermosas como estas.\n\nEspero que nunca me falte mi fotógrafa favorita.\n\nFrancis", imagen: "assets/d19/f5.jpg", requiere: "amanda-dia19", campo: "final" } },
    { dia: 20, tipo: "experiencia", titulo: "Día 20 🧳", texto: "En enero hay un viaje muy importante… y la maleta está sin hacer. ¿Me ayudas? 🧳", archivo: "dia20.html", boton: "Hacer la maleta 🧳",
      carta: { titulo: "Todo listo para enero ✈️", texto: "Gracias por la ayuda, amor, todo cabe.\n\nAunque, si te soy sincero, hay algo muy importante que no cabe en ninguna maleta: las ganas que tengo de verte.\n\nNos vemos muy pronto, princesa.\n\nFrancis", requiere: "amanda-dia20", campo: "final" } },
    { dia: 21, tipo: "experiencia", titulo: "Día 21 🎶", texto: "Hay un disco esperándote en el tocadiscos del castillo… ¿lo ponemos? 💿", archivo: "dia21.html", boton: "Poner el disco 🎶",
      carta: { titulo: "Para ti ⛄", texto: "Creo que del snowman que era antes de este vídeo ya no queda mucho…\n\nGracias por demostrarme lo que es AMOR, y por ser tú…\n\nTan linda, tan amorosa, tan mía, tan Amanda…\n\nForever yours,\n\nFrancis", imagen: "assets/dia21-portada.jpg", requiere: "amanda-dia21", campo: "final" } },
    { dia: 22, tipo: "experiencia", titulo: "Día 22 🔐", texto: "Hay una caja fuerte en el castillo… y la clave solo la sabemos tú y yo 🔐", archivo: "dia22.html", boton: "Abrir la caja fuerte 🔐",
      carta: { titulo: "Lo más bonito que tengo ❤️", texto: "Aquí guardo lo más bonito que tengo…\n\nFrancis", imagen: "assets/dia22-foto.jpg", requiere: "amanda-dia22", campo: "abierta" } },
    { dia: 23, tipo: "experiencia", titulo: "Día 23 🍪", texto: "Alma ha encendido el horno del castillo… ¿hacemos galletas de Navidad? 🍪", archivo: "dia23.html", boton: "Entrar a la cocina 🍪",
      carta: { titulo: "Galletas con amor 🍪", texto: "Las galletas más bonitas de todo el castillo… hechas por la persona más bonita del mundo.\n\nGuárdame una para enero ❤️\n\nFrancis", requiere: "amanda-dia23", campo: "hecho" } },
    { dia: 24, tipo: "experiencia", titulo: "Feliz Nochebuena 🎄", texto: "Alma te está esperando junto al arbolito… ¡ya puedes abrir los regalos! 🎁", archivo: "dia24.html", boton: "Abrir la puerta 🎄",
      carta: { titulo: "Querido Santa…", texto: "La carta que Francis le mandó a Santa está dentro del regalo más grande 🎁\n\nVuelve a abrir el día 24 para leerla otra vez ❤️", imagen: "assets/dia24-foto.jpg", requiere: "amanda-dia24", campo: "gigante" } },
    { dia: 25, tipo: "carta",   titulo: "Feliz Navidad", texto: "Mi regalo favorito de este año eres tú.\n\nFeliz Navidad, mi amor." },
    { dia: 26, tipo: "vale",    titulo: "Vale por un día de pijama", texto: "Sofá, mantita, comida rica y cero planes." },
    { dia: 27, tipo: "cancion", titulo: "Una canción para nosotros", texto: "Esta me recuerda a ti.", enlace: "" },
    { dia: 28, tipo: "foto",    titulo: "Un momento que no quiero olvidar", texto: "", archivo: "" },
    { dia: 29, tipo: "plan",    titulo: "Cita sorpresa", texto: "Antes de que acabe el año, una cita más. Yo invito." },
    { dia: 30, tipo: "carta",   titulo: "Lo mejor de este año", texto: "Lo mejor de este año fue…\n\n(escríbelo tú)" },
    { dia: 31, tipo: "carta",   titulo: "El gran día", texto: "Último día del año y última puertita.\n\n31 días, 31 sorpresas… y todas para decirte lo mismo: te quiero.\n\nFeliz Año Nuevo, Amanda. Que el próximo también sea nuestro. ❤️" }
  ]
};
