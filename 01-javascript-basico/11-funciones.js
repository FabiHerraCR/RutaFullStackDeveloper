/* // Primera funcion
function mostrarBienvenida(){
    console.log("Bienvenido al sistema de estudiantes");
}

mostrarBienvenida();


// Funcion con parametros (recibe dato o datos), en este caso nombre, edad, cedula son parametros
function mostrarEstudiante(nombre, edad, cedula){
    console.log(`----- ESTUDIANTES -----`);
    console.log(`Nombre: ${nombre}`);
    console.log(`Edad: ${edad}`);
    console.log(`Cedula: ${cedula}`);
}

mostrarEstudiante("Fabi", 20, "123456789");


// funciones on returnn (retornan resultados o valores)
function sumar(a, b){
    return a + b;
}

const result = sumar(10,15);
console.log(`Resultado de la suma: ${result}`); */


console.log("----- FUNCIONES CON RETURN -----");

function sumar(a, b){
    return a + b;
}
function restar(a, b){
    return a - b;
}
function multiplicar(a, b){
    return a * b;
}
function dividir(a, b){
    if(b === 0){
        return "No se puede dividir entre cero."
    }
    return a / b;
}

const num1 = 20;
const num2 = 5;

const resultSum = sumar(num1, num2);
const resultRest = restar(num1, num2);
const resultMulti = multiplicar(num1, num2);
const resultDiv = dividir(num1, num2);

console.log(`Suma: ${resultSum}`);
console.log(`Resta: ${resultRest}`);
console.log(`Multiplicion: ${resultMulti}`);
console.log(`Division: ${resultDiv}`);