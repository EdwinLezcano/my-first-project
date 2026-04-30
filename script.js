// Script mejorado - Día 3: Interactividad
console.log("=== Día 3: Agregando Interactividad");
console.log("Hoy estoy cansado, pero toca seguir.");

// Obtener la fecha actual
const hoy = new Date();
const fechaFormateada = hoy.toLocaleDateString('es-MX', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
});

// Mostrar la fecha en página
document.getElementById(`fecha`).textContent = fechaFormateada;

// Cacular días hasta enero 2027
const meta = new Date(`2027-01-01`);
const diasRestantes = Math.floor((meta - hoy) / (1000 * 60 * 60 * 24));

// Actualizar contador
const contadorElement = document.getElementById(`contador`);
contadorElement.textContent = `Días restantes para mi meta: ${diasRestantes}`;

//Mensaje en consola
console.log("Fecha:", fechaFormateada);
console.log("Días hasta enero 2027:", diasRestantes);
console.log("Progreso: Día 3 completado");

// 1. Obtener referencias a los elementos

const mensajeElement = document.getElementById('mensaje');
const botonMotivacion = document.getElementById('botonMotivacion');
const botonProgreso = document.getElementById('botonProgreso');
const botonReset = document.getElementById('botonReset');

// 2. Mensajes motivacionales (array)

const mensajesMotivacion = [
    "¡Vas excelente! Cada línea de código cuenta.",
    "En ${diasRestantes} días estarás aplicando a trabajos en Europa.",
    "Consistencia > Perfección. Sigue así.",
    "Recuerda: hace 3 días no sabías Git. Mira dónde estás ahora.",
    "Tu yo del futuro te agradecerá no rendirte hoy."
];

// 3. Función para mostrar motivación
function mostrarMotivacion(){
    // Elegir mensaje aleatorio
    const indiceAleatorio = Math.floor(Math.random() * mensajesMotivacion.length);
    let mensaje = mensajesMotivacion[indiceAleatorio];

    // Reemplazar ${díasRestantes} con el número real
    mensaje = mensaje.replace('${diasRestantes}', diasRestantes);

    // Mostrar en la página
    mensajeElement.textContent = mensaje;

    // Log en consola
    console.log("Motivación mostrada:", mensaje);
}

// 4. Función para mostrar progreso
function mostrarProgreso() {
    const diasTranscurridos = 3;
    const porcentaje = ((diasTranscurridos / 270) * 100).toFixed(2);

    const mensaje = `Día ${diasTranscurridos} de ~270. Has completado el ${porcentaje}% del camino. ¡Sigue así!`;

    mensajeElement.textContent = mensaje;
    console.log("Progreso", mensaje);
}

// 5. Funcion para resetear
function resetearMensaje() {
    mensajeElement.textContent ="Presiona un botón para ver qué pasa...";
    console.log("Mensaje reseteado");
}

// 6. Agregar event listeners
botonMotivacion.addEventListener('click', mostrarMotivacion);
botonProgreso.addEventListener('click', mostrarProgreso);
botonReset.addEventListener('click', resetearMensaje);

console.log ("Interactividad configurada. Presiona los botones!");
