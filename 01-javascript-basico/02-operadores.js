/* const producto = "Mouse Logitech";
const precio = 25;
const cantidad = 4;
const descuento = 10;

const subtotal = precio * cantidad;
const totalConDescuento = subtotal - descuento;

console.log("Producto:", producto);
console.log("Precio:", precio);
console.log("Cantidad:", cantidad);
console.log("Subtotal:", subtotal);
console.log("Descuento:", descuento);
console.log("Total final:", totalConDescuento); */

/* ---------------------------------------------------------------- */

console.log("----- Descuento por porcentaje -----");

const producto = "Teclado Redragon";
const precio = 40;
const cantidad = 2;
const descuentoPorcentaje = 15; // Descuento del 15%

const subtotal = precio * cantidad;
const descuento = (subtotal * descuentoPorcentaje) / 100;
const totalConDescuento = subtotal - descuento;

console.log("Producto:", producto);
console.log("Precio:", precio);
console.log("Cantidad:", cantidad);
console.log("Subtotal:", subtotal);
console.log("Porcentaje de descuento:", descuentoPorcentaje + "%");
console.log("Descuento:", descuento);
console.log("Total final:", totalConDescuento);