console.log("----- ARRAYS -----");
/* 
const students = ["Fabi", "Carlos", "Ana", "María"];

console.log(students);

console.log("Primer estudiante:", students[0]);
console.log("Segundo estudiante:", students[1]);
console.log("Tercer estudiante:", students[2]);

console.log("Cantidad de estudiantes:", students.length);

console.log("\n----- RECORRER ESTUDIANTES -----");

console.log("\n----- Recorriendo con of -----");
for (let student of students) {
  console.log("Estudiante:", student);
}

console.log("\n----- Recorriendo con in -----");
for (const posicion in students) {
  console.log("Posición:", posicion);
  console.log("Estudiante:", students[posicion]);
}

console.log("\n----- Recorriendo con forEach -----");

students.forEach((estudiante, index) => {
  console.log("Posición:", index, "Estudiante:", estudiante);
}); */


// Metodos basicos de Array

const estudiantes = ["Fabi", "Carlos", "Ana"];

// 2.pop() eliminar ultimo elemento 
estudiantes.push("María");

// 2.pop() eliminar ultimo elemento 
// estudiantes.pop(); se puede guardar el ultimo eliminado asi:
const eliminado = estudiantes.pop();
console.log("Eliminado:", eliminado);

// 3.includes() saber si existe elemento, retorna true o false
/* console.log(estudiantes.includes("Ana"));
console.log(estudiantes.includes("Pedro")); */
// se puede usar en if por ejemplo:

if(estudiantes.includes("Ana")) {
  console.log("Ana está en la lista");
} else {
  console.log("Ana no esta en la lista");
}

// 4.indexOf() obtener la posición
// console.log(estudiantes.indexOf("Carlos"));
const posicionCarlos = estudiantes.indexOf("Carlos");
console.log("Posicion de Carlos:",posicionCarlos);

console.log(estudiantes);