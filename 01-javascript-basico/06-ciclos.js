console.log("\n----- Contar del 1 al 5 -----");

for (let i = 1; i <= 5; i++) {
  console.log("Número:", i);
}


console.log("\n----- Contar del 0 al 4 -----");

for (let i = 0; i < 5; i++) {
  console.log("Número:", i);
}


console.log("\n----- tabla del 5 -----");

const num = 5;

for (let i = 1; i <=10; i++){
  const result = num * i;
  console.log(num, "x", i,"=", result);
}

console.log("\n----- pares o impares -----");

for (let i = 1; i <= 10; i++) {
  if(i % 2 === 0) {
    console.log(i, "es par");
  }
  if(i % 2 !== 0){
    console.log(i, "es impar")
  }
}