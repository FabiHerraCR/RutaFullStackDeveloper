console.log("----- Array de objetos -----");

const estudiantes = [
  {
    nombre: "Fabi",
    edad: 19,
    cedula: "123456789",
    activo: true,
  },
  {
    nombre: "Carlos",
    edad: 20,
    cedula: "987654321",
    activo: true,
  },
  {
    nombre: "Ana",
    edad: 18,
    cedula: "555555555",
    activo: false,
  },
];

// Acceder a un estudiante:
// console.log("Primer estudiante:", estudiantes[0]);
// console.log("Nombre del primer estudiante:", estudiantes[0].nombre);
// console.log("Edad del segundo estudiante:", estudiantes[1].edad);
// console.log("Cedula del tercer estudiante:", estudiantes[2].cedula);

// Recorrer todos los estudiantes:

console.log("----- LISTA DE ESTUDIANTES -----");

for (const estudiante of estudiantes) {
  console.log("Nombre:", estudiante.nombre);
  console.log("Edad:", estudiante.edad);
  console.log("Cédula:", estudiante.cedula);
  if (estudiante.activo) {
    console.log(estudiante.nombre, "esta activ@.");
  } else {
    console.log(estudiante.nombre, "esta inactiv@.");
  }
  console.log("---------------");
}

console.log("-----------------------------------------");
console.log("-------- BUSCAR ESTUDIANTE POR ID -------");

const findId = "987654321";
let studentFound = null;

for (const estudiante of estudiantes) {
  if (estudiante.cedula === findId) {
    studentFound = estudiante;
  }
}

if (studentFound) {
  console.log("----- ESTUDIANTE ENCONTRADO -----");
  console.log("Nombre:", studentFound.nombre);
  console.log("Edad:", studentFound.edad);
  console.log("Cédula:", studentFound.cedula);
} else {
  console.log("No se encontro ningun estudiante con esa cédula.");
}



// BUSCAR E ARRAYS CON EL MÉTODO find()
console.log("-------- BUSCAR ESTUDIANTE POR ID USANDO FIND -------");

const cedulaBuscada2 = "555555555";

const estudianteEncontrado2 = estudiantes.find((estudiante) => {
  return estudiante.cedula === cedulaBuscada2;
});

if(estudianteEncontrado2){
  console.log("Estudiante encontrado:");
  console.log(`Nombre: ${estudianteEncontrado2.nombre}`)
  console.log(`Edad: ${estudianteEncontrado2.edad}`)
  console.log(`Cédula: ${estudianteEncontrado2.cedula}`)
} else {
  console.log("No se encontró ningún estudiante con esa cédula.");
}
