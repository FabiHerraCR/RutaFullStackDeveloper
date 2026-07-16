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

const resultadoBusqueda = buscarEstudiantePorCedula(estudiantes, "987654321");

if (resultadoBusqueda) {
  console.log(`----- ESTUDIANTE ENCONTRADO -----`);
  console.log(`Nombre: ${resultadoBusqueda.nombre}`);
  console.log(`Edad: ${resultadoBusqueda.edad}`);
  console.log(`Cedula: ${resultadoBusqueda.cedula}`);
} else {
  console.log("No se encontró ningún estudiante.");
}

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

const nuevoEstudiante = {
  nombre: "María",
  edad: 22,
  cedula: "111111111",
  activo: true,
};

const estudianteAgregado = agregarEstudiante(estudiantes, nuevoEstudiante);

if (estudianteAgregado) {
  console.log("Estudiante agregado correctamente.");
} else {
  console.log("No se pudo agregar: la cédula ya existe.");
}


function editarEstudiante(listaEstudiantes, cedulaBuscada, nuevoNombre, nuevadEdad, nuevoEstado){
  const posicionEstudiante = listaEstudiantes.findIndex((estudiante) => {
    return estudiante.cedula === cedulaBuscada;
  });

  if(posicionEstudiante === -1){
    return false;
  } else{
    listaEstudiantes[posicionEstudiante].nombre = nuevoNombre;
    listaEstudiantes[posicionEstudiante].edad = nuevadEdad;
    listaEstudiantes[posicionEstudiante].activo = nuevoEstado;

    return true;
  }
}



// Probar funcion de editar:

const estudianteEditado = editarEstudiante(
  estudiantes,
  "987654321",
  "Carlos Ramírez",
  21,
  false
);

if (estudianteEditado) {
  console.log("Estudiante actualizado correctamente.");
} else {
  console.log("No se encontró el estudiante que desea editar.");
}

mostrarEstudiantes(estudiantes);