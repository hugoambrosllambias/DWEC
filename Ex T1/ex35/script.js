// Activitat 3.5

// 3.5.1 Utiliza find para obtener la primera temperatura inferior a cero y controla el caso en el que
// no exista.

const temperaturas = [2, 4, 21, 18, -2, 24, -1, 20];

const temperaturaNeg = temperaturas.find((temperatura) => temperatura <0);

console.log(`Primera tempreatura negativa: ${temperaturaNeg}`);

// 3.5.2 Comprueba con some si un array contiene algún múltiplo de 5.

const numeros = [2, 54, 23, 21, 24, 12];

const hayMultiplo5 = numeros.some((numero) => numero % 5 === 0);

console.log(`Existe algun multiplo de 5?: ${hayMultiplo5}`);
// 3.5.3 Comprueba con every si todas las contraseñas de un array tienen al menos ocho
// caracteres.

const contrasenas = ["PerePons", "dequa20.", "OliverKahn", "Nature82"];

const contrasenasValidas = contrasenas.every((contrasena)=> contrasena.length >= 8);
console.log(`Las contraseñas son validas: `, contrasenasValidas);

// 3.5.4 Calcula con reduce el total y la media de un array de gastos.
const gastos = [23.2, 60.7, 43.0, 200.0, 21.2];

const total = gastos.reduce((gasto, acumulador)=>{
    return acumulador + gasto;
});

console.log(`Media: ${(total/ gastos.length).toFixed(2)} €`);

// 3.5.5 Ordena una copia de un array de números de mayor a menor sin modificar el original.

const numerosOrdenados = numeros.slice();
numerosOrdenados.sort((a, b) => b - a);
console.log(`Numeros desordenados: ${numeros}`);
console.log(`Numeros ordenados: ${numerosOrdenados}`);

// 3.5.6 A partir de un array de palabras, encuentra la primera que empiece por vocal, comprueba
// si todas tienen contenido y calcula el número total de caracteres.
const palabras = ["Carta", "Malta", "Lima", "Peru", "Anterior", "Epílogo"];
const vocales = "aeiou";

const primeraPalabraVocal = palabras.find((palabra) => vocales.includes(palabra.charAt(0).toLowerCase()));

console.log(`Primera palabra que empiece por vocal: ${primeraPalabraVocal}`);

const tienenCont = palabras.every((palabra) => palabra.length >= 1);

console.log(`Tienen contenido: ${tienenCont}`);

const nCarTotal = palabras.reduce((acumulador, palabra)=> acumulador + palabra.length, 0);

console.log(`Numero total de caracteres: ${nCarTotal} caracteres`);
