// Activitats UD03 — JavaScript avançat: arrays, funcions i objectes

// Activitat 3.4

// 3.4.1 Mostra amb forEach els elements d’un array de noms precedits per la seva posició..
const nombres = ["Pere", "Angel", "Joan", "Sergi", "Diego", "Kai"];

nombres.forEach((nombre, index)=>{
    console.log(`${index + 1}: ${nombre}`);
});

// 3.4.2 A partir d’un array de preus, crea amb map un array amb un descompte del 15 %..
const precios = [19.2, 20.0, 4.1, 3.6, 7.0, 64.1];

const preciosDesc = precios.map(precio => (precio*0.85).toFixed(2));
console.log(precios, preciosDesc)
// 3.4.3 A partir d’un array de paraules, conserva amb filter les que tenguin cinc caràcters o més.
const palabras = ["Caracter", "Carisma", "catapulta", "carta", "cal", "call"];

const palabrasLargas = palabras.filter(palabra => palabra.length >= 5);
console.log(palabrasLargas);

// 3.4.4 Converteix un array de minuts en textos del tipus “2 h 15 min” mitjançant map.
const minutos = [60, 128, 144, 241, 310];
const horasMin = minutos.map((minuto)=>{
    const minutos = minuto % 60;
    const horas = (minuto - minutos) / 60;

    return `${horas} h i ${minutos} min`; 
});

console.log(horasMin);

// 3.4.5 Encadena filter i map per obtenir el quadrat de tots els nombres positius d’un array.

const numeros = [-1, 10, 5.2, 66, 41, 92, 54];
const numPosQuadrat = numeros
    .filter(numero => numero >= 0)
    .map(numero => (numero**2).toFixed(2));

console.log(numPosQuadrat);
    
// 3.4.6 Demana una paraula i filtra totes les cadenes d’un array que la contenguin, ignorant
// majúscules i minúscules.
const supermercados = ["Carrefour", "Mercadona", "Aldi", "Dia", "LIDL", "Eroski"];
const palabra = "Ca";

const palabraPresente = supermercados.filter((supermercado) =>{
    return supermercado.toLowerCase().includes(palabra.toLowerCase())
});

console.log(supermercados, palabraPresente);