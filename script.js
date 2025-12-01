const frases = [
    // --- TUS FRASES ORIGINALES ---
    "No tienes que poder con todo hoy, solo dar un paso.",
    "Tú vales más de lo que este momento te hace creer.",
    "Lo que hoy duele, mañana será fuerza.",
    "No confundas un mal capítulo con el final del libro.",
    "Estás sanando, aunque no siempre lo notes.",
    "Eres suficiente, incluso en tus días más difíciles.",
    "No te perdiste, te estás redescubriendo.",
    "La vida aún tiene cosas hermosas preparadas para ti.",
    "Tu corazón merece calma, no guerras.",
    "Lo que te rompió no define lo que serás.",
    "No tienes que demostrar nada, tú ya eres luz.",
    "Sigues aquí, y eso ya es una victoria enorme.",
    "No regreses a lo que te hirió solo porque lo extrañas.",
    "Todo sanará, incluso tú.",
    "Un día vas a sonreír y entenderás por qué esto tenía que pasar.",
    "No te quedes donde tu alma se marchita.",
    "Mereces un amor que te sostenga, no que te desgaste.",
    "Hay rupturas que son rescates disfrazados.",
    "Con cada día que pasa, duele menos, aunque no lo notes.",
    "Eres más fuerte que este momento.",
    "Lo que viene será mejor que lo que se fue.",
    "Tu valor no disminuye por la incapacidad de otro para verlo.",
    "Permítete sentir, pero no quedarte.",
    "No fallaste. Simplemente aprendiste.",
    "Alguien allá afuera está deseando conocer a alguien como tú.",
    "El amor propio también es una relación que hay que cuidar.",
    "Estás construyendo una versión más sabia de ti misma.",
    "Tú eres tu mejor hogar.",
    "Respira… no tienes que resolverlo todo hoy.",
    "Tu corazón, incluso roto, sigue siendo hermoso.",
    "A veces perder también es una forma de ganar paz.",
    "No te rindas: estás más cerca de sanar de lo que crees.",
    "El proceso es lento, pero nunca inútil.",
    "Lo que das, vuelve. Y tú das belleza y bondad.",
    "Tu sensibilidad no es debilidad; es tu superpoder.",
    "No estás sola: tienes gente que te quiere y te sostiene.",
    "Cada día te estás convirtiendo en alguien más fuerte.",
    "Tu historia no termina aquí.",
    "Un mal día no significa una mala vida.",
    "Lo que hoy pesa, mañana será liviano.",
    "Eres el tipo de persona que merece un amor tranquilo.",
    "No te compares: cada quien tiene su propio ritmo.",
    "Tu capacidad de volver a intentar te hace increíble.",
    "No te castigues por sentir: es humano, es real.",
    "Lo mejor de tu vida no ha ocurrido todavía.",
    "Mereces cariño, paciencia y respeto, incluso de ti misma.",
    "No eres difícil de querer; estuviste amando en el lugar equivocado.",
    "Tu corazón es resiliente, incluso cuando duda.",
    "Hoy tal vez duela, pero mañana será más soportable.",
    "Vendrán días en los que agradecerás no haber vuelto atrás.",

    // --- 20 NUEVAS FRASES (Estilo sanación/motivación) ---
    "Confía en los tiempos de tu vida, no llegas tarde a nada.",
    "Tu paz mental es el nuevo éxito, cuídala.",
    "Eres la obra de arte y el artista al mismo tiempo.",
    "A veces, soltar es el acto de amor más grande hacia ti misma.",
    "La versión de ti que viene te va a encantar.",
    "No eres lo que logras, eres quien eres mientras intentas lograrlo.",
    "Date el crédito que mereces por haber llegado hasta aquí.",
    "Está bien no tener todas las respuestas ahora mismo.",
    "Tu intuición te está guiando, aprende a escucharla.",
    "Eres un jardín entero, no dejes que nadie te trate como una sola flor.",
    "El brillo que ves en otros también vive dentro de ti.",
    "No necesitas la aprobación de nadie para ser real.",
    "Tus emociones son mensajeras, no enemigas.",
    "La calma también es productiva.",
    "Volver a empezar es la oportunidad de hacerlo con más sabiduría.",
    "Eres magia incluso en tus días de caos.",
    "Que tu niña interior se sienta orgullosa de la mujer que eres hoy.",
    "No busques afuera lo que ya tienes dentro: luz y fuerza.",
    "Abraza tu proceso, es único y es tuyo.",
    "Recuerda: eres amada, eres valiosa, eres importante."
];

const fondos = [
    // Imágenes de alta calidad tipo 'Aesthetic'
    "https://images.unsplash.com/photo-1469259943454-aa100abba749?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1455659817273-f96807779a8a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1747710109053-6a8bcbd58f7d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1619441207978-3d326c46e2c9?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1601694090572-98694c8b3b85?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1536152470836-b943b246224c?q=80&w=738&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1500964757637-c85e8a162699?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?q=80&w=693&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1496062031456-07b8f162a322?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
];

function generarTarjeta() {
    const fraseRandom = Math.floor(Math.random() * frases.length);
    const fondoRandom = Math.floor(Math.random() * fondos.length);

    document.getElementById("message").textContent = frases[fraseRandom];
    document.getElementById("card").style.backgroundImage = `url('${fondos[fondoRandom]}')`;
}

// Ejecutar solo una vez al abrir
window.onload = generarTarjeta;