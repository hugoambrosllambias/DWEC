// 3.2.1 Crea una funció executarOperacio(a, b, callback) i prova-la amb callbacks per sumar,
// restar i calcular el màxim.

function executarOperacio(a, b, operacion) {
  return operacion(a, b);
}

const sumar = (x, y) => {
    return x + y;
}
const restar = (x, y) => {
    return x - y
};
const maxim = (x, y) => {
    return (x > y ? x : y)
};

console.log("Suma:", executarOperacio(10, 5, sumar));
console.log("Resta:", executarOperacio(10, 5, restar));
console.log("Màxim:", executarOperacio(10, 5, maxim));

// 3.2.2 Crea un array amb cinc temperatures. Mostra-les amb for i torna-les a mostrar amb for...of.
const temperatures = [16, 16.7, 24, 26, 21];

//FOR
for (let i = 0; i < temperatures.length; i++) {
  console.log(temperatures[i]);
}

//FOR OF
for (const temperatura of temperatures) {
  console.log(temperatura);
}

// 3.2.3 Calcula manualment la suma, la mitjana, el valor màxim i el valor mínim d’un array de
// nombres.

const nombres = [12, 5, 27, 8, 15];

let suma = 0;
let maximValor = nombres[0];
let minimValor = nombres[0];

//calcular suma de temperaturas, temperatura maxima y minima
for (let i = 0; i < nombres.length; i++) {
  const num = nombres[i];
  suma += num;
  
  if (num > maximValor) maximValor = num;
  if (num < minimValor) minimValor = num;
}

const mitjana = suma / nombres.length;

console.log(`Suma: ${suma}`);
console.log(`Media: ${mitjana}`);
console.log(`Maximo: ${maximValor}`);
console.log(`Minimo: ${minimValor}`);

// 3.2.4 Crea una funció comptarMajorsQue(valors, limit) que retorni quants elements superen el
// límit.

function comptarMajorsQue(valors, limit) {
  let comptador = 0;
  for (const valor of valors) {
    if (valor > limit) {
      comptador++;
    }
  }
  return comptador;
}

const meusValors = [10, 25, 30, 5, 40, 15];
console.log("Mayores: ", comptarMajorsQue(meusValors, 20));

// 3.2.5 Crea una funció transformarArray(valors, callback) que construeixi i retorni un array nou
// aplicant el callback a cada element.

function transformarArray(valores, callback) {
  const array = [];
  for (let i = 0; i < valores.length; i++) {
    array.push(callback(valores[i]));
  }
  return array;
}

const arrayOriginal = [1, 2, 3, 4];

const duplicar = (num) => num * 2;

const arrayMultiplicado = transformarArray(arrayOriginal, duplicar);

console.log("Original:", arrayOriginal);
console.log("Transformado:", arrayMultiplicado);