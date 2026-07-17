const readline = require("node:readline"); // Cargar herramienta integrada para leer info escrita en terminal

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

// Funcion de mostrar la lista de estudiantes la cual podemos reutilizar varias veces
function mostrarEstudiantes(listaEstudiantes) {
  console.log("----- LISTA DE ESTUDIANTES -----");

  for (const estudiante of listaEstudiantes) {
    let cont = 1;
    console.log(`${cont++}.Nombre: ${estudiante.nombre}`);
    console.log(`${cont++}.Edad: ${estudiante.edad}`);
    console.log(`${cont++}.Cedula: ${estudiante.cedula}`);
    console.log("--------------------");
  }
}

// mostrarEstudiantes(estudiantes);

// Función para buscar por cédula
function buscarEstudiantePorCedula(listaEstudiantes, cedulaBuscada) {
  const estudianteEncontrado = listaEstudiantes.find((estudiante) => {
    return estudiante.cedula === cedulaBuscada;
  });
  return estudianteEncontrado;
}

/* const resultadoBusqueda = buscarEstudiantePorCedula(estudiantes, "987654321");

if (resultadoBusqueda) {
  console.log(`----- ESTUDIANTE ENCONTRADO -----`);
  console.log(`Nombre: ${resultadoBusqueda.nombre}`);
  console.log(`Edad: ${resultadoBusqueda.edad}`);
  console.log(`Cedula: ${resultadoBusqueda.cedula}`);
} else {
  console.log("No se encontró ningún estudiante.");
} */

// Verificar si la cedula existe en la lista de estudiantes y agregar estudiante

function agregarEstudiante(listaEstudiantes, nuevoEstudiante) {
  const cedulaExiste = listaEstudiantes.some((estudiante) => {
    return estudiante.cedula === nuevoEstudiante.cedula;
  });

  if (cedulaExiste) {
    return false;
  }

  listaEstudiantes.push(nuevoEstudiante);
  return true;
}
// PRUEBA:

// Funcion para editar estudiante

function editarEstudiante(
  listaEstudiantes,
  cedulaBuscada,
  nuevoNombre,
  nuevadEdad,
  nuevoEstado,
) {
  const posicionEstudiante = listaEstudiantes.findIndex((estudiante) => {
    return estudiante.cedula === cedulaBuscada;
  });

  if (posicionEstudiante === -1) {
    return false;
  } else {
    listaEstudiantes[posicionEstudiante].nombre = nuevoNombre;
    listaEstudiantes[posicionEstudiante].edad = nuevadEdad;
    listaEstudiantes[posicionEstudiante].activo = nuevoEstado;

    return true;
  }
}
// Probar funcion de editar:

// Funcion eliminar estudiante
function eliminarEstudiante(listaEstudiates, cedulaBuscada) {
  const posicionEstudiante = listaEstudiates.findIndex((estudiante) => {
    return estudiante.cedula === cedulaBuscada;
  });

  if (posicionEstudiante === -1) {
    return null;
  } else {
    const estudianteEliminado = listaEstudiates[posicionEstudiante];
    listaEstudiates.splice(posicionEstudiante, 1);

    return estudianteEliminado;
  }
}

// Probar eliminar

// Funcion para mostrar datos de u estudiante
function mostrarEstudiante(estudiante) {
  if (estudiante) {
    console.log("----- DATOS DEL ESTUDIANTE -----");
    console.log(`Nombre: ${estudiante.nombre}`);
    console.log(`Edad: ${estudiante.edad}`);
    console.log(`Cédula: ${estudiante.cedula}`);
    console.log(`Activo: ${estudiante.activo}`);
  } else {
    console.log("No se encontró ningún estudiante.");
    return false;
  }
}

// Funcion para mostrar menu
function mostrarMenu() {
  console.log("\n----- MENÚ DE ESTUDIANTES -----");
  console.log("1. Agregar estudiante");
  console.log("2. Ver estudiantes");
  console.log("3. Buscar estudiante");
  console.log("4. Editar estudiante");
  console.log("5. Eliminar estudiante");
  console.log("6. Salir");
}

// Funcion para ejecutar la opcion
function ejecutarOpcion(opcion, r1) {
  switch (opcion) {
    case 1:
      r1.question("Digite el nombre: ", (nombreIngresado) => {
       r1.question("Digite la edad: ", (edadIngresada) => {
        r1.question("Digite la cédula: ", (cedulaIngresada) => {
          //Crear el objeto del nuevo estudiante:
          const nuevoEstudiante = {
            nombre: nombreIngresado,
            edad: Number(edadIngresada),
            cedula: cedulaIngresada,
            activo: true,
          };

          const estudianteAgregado = agregarEstudiante(estudiantes, nuevoEstudiante);

          if(estudianteAgregado){
            console.log("Estudiante agregado correctamente.");
            mostrarEstudiantes(estudiantes);
          } else {
            console.log("No se pudo agregar: la cédula ya existe.");
          }

          r1.close();
        });
       });
      });
      
      break;

    case 2:
      mostrarEstudiantes(estudiantes);
      break;

    case 3:
      r1.question("Digite la cédula del estudiante: ", (cedulaIngresada) => {
        const estudianteEncontrado = buscarEstudiantePorCedula(
          estudiantes,
          cedulaIngresada,
        );

        mostrarEstudiante(estudianteEncontrado);

        r1.close();
      });

      break;

    case 4:
      console.log("Seleccionaste: Editar estudiante");
      break;

    case 5:
      console.log("Seleccionaste: Eliminar estudiante");
      break;

    case 6:
      console.log("Saliendo del sistema...");
      break;

    default:
      console.log("Opción inválida.");
      break;
  }
}

/* const opcionSeleccionada = 2;

mostrarMenu();
console.log(`Opción seleccionada: ${opcionSeleccionada}`);
ejecutarOpcion(opcionSeleccionada); */

// Interfaz: se debe crear para poder leer y mostrar datos recibidos desde la terminal

// Leer datos del usuario creando interfaz:
const r1 = readline.createInterface({
  input: process.stdin, // Recibe Info
  output: process.stdout, // Mostrar Info en terminal
});

// Preguntar la opción:
mostrarMenu();


// Pedir opcion al usuario
r1.question("Seleccione una opción: ", (respuesta) => {
  const opcionSeleccionada = Number(respuesta);

  console.log(`Ópcion seleccionada: ${opcionSeleccionada}`);

  ejecutarOpcion(opcionSeleccionada, r1);
});
