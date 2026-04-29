// Script mejorado - Día 2
console.log("=== Día 2: Proyecto mejorado");
console.log("Hoy agregué CSS y mejoré la funcionalidad");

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
console.log("Progreso: Día 2 completado");