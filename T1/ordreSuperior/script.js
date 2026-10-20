// Funciones superiores
// aquellas que cumplen 1 de 2 condiciones: que reciben 1 o mas funciones como parametros o retornan una funcion como resultado
function calcular(a, b, operacio){
    return operacio(a,b);
}

const sumar = (a, b) => a + b;
const multiplicar = (a , b) => a*b;

// console.log(calcular(20, 10, sumar));
// console.log(calcular(20, 10, multiplicar));

function creaMultiplicador(factor) {
    return function(numero){
        return factor * numero;
    }
}

const duplicar = creaMultiplicador(2);
const triplicar = creaMultiplicador(3);

// console.log(duplicar(5));
// console.log(triplicar(5));

// Arrays
// estructura que permite guardar varios valores en una variable. Cada elemento ocupa un lugar indexado (0)



const buit = [];
buit[0] = 23;
// console.log(buit)

const colors = new Array("vermell", "yellow", "green", "blue");
const coches = new Array(5);
// console.log(coches.length);


//CREAR ARRAY MULTITIPO

const arrayMacedonia = [0, "hola", true, "no"];

// console.log(arrayMacedonia);
const colors2 = ["magenta", "turquesa"];

// for(let i = 0; i<colors.length; i++){
//     console.log(colors[i]);
// }

// for(let color of colors){
//     console.log(color);
// }

let i = 0;

while(i < colors.length){
    console.log(colors[i]);
    i++;
}

//con el array de notas, calculad la suma de las notas y cuantas de ellas suponen un aprobado (>=5). Mostrar por pantalla la media y cuantas han aprobado

const notas = [6, 7, 6.4, 9.8, 4, 2.4];

let aprobados = 0;
let suma = 0;

for(const nota of notas){
    suma+=nota;
    if(nota >= 5){
        aprobados++;
    }
}

console.log(`Media: ${(suma/notas.length).toFixed(2)}`);
console.log(`Aprobados: ${aprobados}`);


//Metodos de array

// AFOS
// foreach, map y filter (metodos de array y funciones de orden superior (reciben un callback))

const arrayProva = [2, 4, 6, 1, -2];

//arayProva.nomMetode((element, index, arrayComplet) => {
//  instruccions del callback
// });

// forEach (recorre y modifica los elementos y devuelve un array diferente del original)

const llenguatges= ["Python", "JavaScript", "Java"];
llenguatges.forEach((llenguatge, index) =>{
    console.log(`${index + 1}.${llenguatge}`);
});

// map (Transforma cada elemento de la array segun el callback que le llega y RETORNA una array nuevo con el mismo N de elementos)

const preus = [10, 25, 40];

const preuIva = preus.map(preu => preu*1.21);

console.log(preus, preuIva);
 

//Crear un array de nombres y aplicar un mapeo para que devuelva una lista de los nombres (1. nopmbre, 2. nombre)

const nombres = ["Pere", "Angel", "Joan", "Joaquin", "Kai"];

const nombresLlista = nombres.map((nombre, index) => `${index+1}: ${nombre}` )

console.log(nombresLlista)

// filter (recorre todos los elementos. Devuelve un array nuevo pero no devuelve un array con el mismo n de elementos (igual o menor))

const notes = [3, 7, 9, 1, 8, 5, 10, 2];

const aprovats = notes.filter((nota) =>{
   return nota >= 5;
})

console.log(notes, aprovats);

//utilizar el array de nombres y mostrar aquellos que tengan mas de 5 char

const nomLlarg = nombres.filter(nombres => nombres.length >= 5);

console.log(nomLlarg);

//Encadenar los 3 metodos

const resultat = notes
    .filter(nota => nota % 2 === 0)
    .map(nota => nota * 10);


console.log(notes);
console.log(resultat);

const temperaturasC = [12, 18, 25, 30, 2, 8, 0, -10];

const temperaturesAltes = temperaturasC
    .filter(c => c >18)
    .map(c => (c * 9 / 5) + 32);


console.log(temperaturasC);
console.log(temperaturesAltes);