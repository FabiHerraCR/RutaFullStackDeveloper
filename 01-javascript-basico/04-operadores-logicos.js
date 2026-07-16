const usuario =  "Fabi";
const edad = 19;
const tieneCuentas = true;
const estaBloqueado = false;

if (edad >= 18  && tieneCuentas && !estaBloqueado) {
    console.log("Usuario autorizado");
} else {
    console.log("Usuario no autorizado");
}