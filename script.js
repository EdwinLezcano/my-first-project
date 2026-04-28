// Mi primer código JavaScript
console.log("Hola desde JavaScript!");
console.log("Hoy comenzó mi camino como developer");

// Obtener la fecha actual
const hoy = new Date();
const fechaFormateada = hoy.toLocaleDateString('es-MX', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
});

//mostrar la fecha en página
document.getElementById('fecha').textContent = fechaFormateada;

//Mensaje de bienvenida
console.log("Fecha de hoy:", fechaFormateada);
console.log("Días hasta enero 2027:", Math.floor((new Date ('2027-01-01') - hoy) / (1000 * 60 * 60 * 24)));