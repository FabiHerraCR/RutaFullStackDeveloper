console.log("----- Métodos de arrays -----");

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
  {
    nombre: "María",
    edad: 22,
    cedula: "111111111",
    activo: true,
  },
];

// METODO FIND
/* console.log("----- find() -----");

const cedulaBuscada = "555555555";

const estudianteEncontrado = estudiantes.find((estudiante) => {
  return estudiante.cedula === cedulaBuscada;
});

if (estudianteEncontrado) {
  console.log(`Estudiante encontrado: ${estudianteEncontrado.nombre}`);
} else {
  console.log("No se encontro el estudiante.");
} */

// METODO FILTER: filtramos a los que esten activos
/* console.log("----- filter() -----");

console.log("----- ESTUDIANTES ACTIVOS -----");

const estudiantesActivos = estudiantes.filter((estudiante) => {
  return estudiante.activo;
}); */

// MEZCLAR FILTER + MAP

/* const nombresActivos = estudiantesActivos.map((estudiante) => {
  return estudiante.nombre;
});

// Para mostrarlos:

for (const estudiante of nombresActivos) {
  console.log(`${estudiante}, esta activo.`);
}

for (const estudiante of estudiantesActivos){
  console.log(`${estudiante.nombre}, esta activ@`);
}

console.log("----------------");
console.log("----- ESTUDIANTES INACTIVOS -----");

const estudiantesInactivos = estudiantes.filter((estudiante) => {
  return !estudiante.activo;
});

for (const estudiante of estudiantesInactivos) {
  console.log(`${estudiante.nombre}, esta inactiv@.`);
} */

// MAP: hace una lista de otra, ejemplo:
/* console.log("----------------");
console.log("------- MOSTRAR NOMBRES CON MAP() ------");
const nombres = estudiantes.map((estudiante) => {
  return estudiante.nombre;
});

for (const estudiante of nombres) {
  console.log(`Nombre: ${estudiante}`);
}

console.log("----- MAP: objetos resumidos -----");

const estudiantesResumen = estudiantes.map((estudiante) => {
  return {
    nombre: estudiante.nombre,
    cedula: estudiante.cedula,
  };
});

console.log(estudiantesResumen); */

// METODO SOME: devuelve true si al menos un elemento cumple la condicion

/* console.log("----- SOME: validar si existe cédula -----");

const nuevaCedula = "123456789";

const existeCedula = estudiantes.some((estudiante) => {
  return estudiante.cedula === nuevaCedula;
});


if(existeCedula){
  console.log("Ya existe un estudiante con esa cedula.");
} else {
  console.log("La cédula esta disponible.");

} */

// MEZCLAR SOME CON PUSH, revisar si a la hora de agregar estudiante no se repita una cedula que ya existe.

/* console.log("----- Agregar estudiante validando cédula -----");

const nuevoEstudiante = {
  nombre: "Luis",
  edad: 21,
  cedula: "222222222",
  activo: true
};

const cedulaYaExiste = estudiantes.some((estudiante) => {
  return estudiante.cedula === nuevoEstudiante.cedula;
});

if(cedulaYaExiste){
  console.log("No se puede agregar. La cédula ya existe. ");
} else {
  estudiantes.push(nuevoEstudiante);
  console.log("Estudiante agregado correctamente. ");

}

for (estudiante of estudiantes){
  console.log(`Nombre:${estudiante.nombre}`);
  console.log(`Edad:${estudiante.edad}`);
  console.log(`Cedula:${estudiante.cedula}`);
  console.log(`Activo:${estudiante.activo}`);
  console.log("----------");
}

// VER SOLO ACTIVOS, usando filter() de nuevo.
console.log("----- ACTIVOS: -----");

const actives = estudiantes.filter((estudiante) => {
  return estudiante.activo;
})

for (const activos of actives){
  console.log(`Nombre:${activos.nombre}`);
  console.log(`Edad:${activos.edad}`);
  console.log(`Cedula:${activos.cedula}`);
  console.log(`Activo:${activos.activo}`);
  console.log("----------");
}  */

// findIndex()
// BUSCAR INDICE DE UN ELEMENTO: findIndex() en este caso buscamos el indice de un estudiante por su cedula.
//La primera posicion de un array es 0
/* console.log("----- FINDINDEX: buscar posición por cédula -----");

const cedulaParaBuscarPosicion = "987654321";

const posicionEstudiante = estudiantes.findIndex((estudiante) => {
  return estudiante.cedula === cedulaParaBuscarPosicion;
});

console.log(`Posicion encontrada: ${posicionEstudiante}`);

if(posicionEstudiante !== -1){
  console.log(`Estudiante enontrado en la posicion: ${posicionEstudiante}`);
  console.log(`Nombre: ${estudiantes[posicionEstudiante].nombre}`);
} else {
  console.log("No se encontró ningún estudiante con esa cédula.");
} */

// EJEMPLO DE USO DE findIndex() al editar un estudiante

/* console.log("----- EDITAR ESTUDIANTE -----");

const cedulaParaEditar = "987654321";

const posicionEditar = estudiantes.findIndex((estudiante) => {
  return estudiante.cedula === cedulaParaEditar;
});

if (posicionEditar !== -1) {
  estudiantes[posicionEditar].nombre = "Carlos actualizado";
  estudiantes[posicionEditar].edad = 21;

  console.log("Estudiante actualizado correctamente.");
  console.log(estudiantes[posicionEditar]);
} else {
  console.log("No se encontró ningún estudiante con esa cédula.");
} */


// Ejemplo de uso de findIndex() al eliminar un estudiante con splice()
console.log("----- ELIMINAR ESTUDIANTE -----");

const cedulaParaEliminar = "555555555";

const posicionEliminar = estudiantes.findIndex((estudiante) => {
  return estudiante.cedula === cedulaParaEliminar;
});

if(posicionEliminar !== -1){
  const nombreEliminadio = estudiantes[posicionEliminar].nombre;
  console.log(`${nombreEliminadio}, eliminado correctamente.`);
  estudiantes.splice(posicionEliminar, 1);
} else {
  console.log("No se encontró ningún estudiante con esa cédula.");
}

let cont = 1;
console.log("=== LISTA LUEGO DE ELIMINAR ===");
for (const estudiante of estudiantes){
  console.log(`${cont++}.${estudiante.nombre} - ${estudiante.cedula}`);
}