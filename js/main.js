// Solicitar Datos
const apellido = prompt("Ingrese su Apellido: ");
const nombre = prompt("Ingrese su Nombre: ");
let edad = prompt("Ingrese su Edad: ");

// Convertir al tipo Number
edad = parseInt(edad);

// Operacion numérica
const nacimiento1 = 2026 - edad;
const nacimiento2 = nacimiento1 - 1;

// Concatenar Informacion
alert(
  apellido +
    " " +
    nombre +
    " ha nacido entre el año " +
    nacimiento2 +
    " y el año " +
    nacimiento1,
);
