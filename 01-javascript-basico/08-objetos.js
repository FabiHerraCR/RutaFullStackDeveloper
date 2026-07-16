// crear un objeto:
console.log("----- OBJETOS -----")
const estudiante = {
    nombre: "Fabi",
    edad: 19,
    cedula: 123456789,
    carrera: "Ingeieria en Sistemas",
    activo: true
};

// Ver el objeto:
console.log(estudiante)

// 2. Acceder a sus propiedades
console.log("\nNombre:",estudiante.nombre);
console.log("Edad:",estudiante.edad);
console.log("Cedula:",estudiante.cedula);
console.log("Carrera:",estudiante.carrera);
console.log("Activo:",estudiante.activo);

console.log("\n----- MODIFICAR OBJETO -----")
// 3. Modificar propiedades
estudiante.edad = 20;
console.log("Nueva edad:", estudiante.edad, "\n");


// 4. Agregar una nueva propiedad
estudiante.email = "fabianmh1007@gmail.com";
console.log("Propiedad agregada:", estudiante.email, "\n");
console.log(estudiante, "\n");


// 5. Objeto + condicional
console.log("----- Verificacion de estudiante -----");

if(estudiante.activo){
    console.log("El estudiante esta activo\n");
} else {
    console.log("El estudiante no esta activo\n");

}


// 6. Usando ! cuando tiene sentido
console.log("----- Verificacion de bloqueo -----");
// Agregar propiedad
estudiante.bloqueado = false;

if(!estudiante.bloqueado){
    console.log("El estudiante puede ingresar.\n");
} else {
    console.log("El estudiante esta bloqueado.\n");

}