// Activitat 2.2.1 Classificador de notes
// Creau una variable nota. Validau que sigui un nombre entre 0 i 10 i mostrau Suspès, Bé, Notable
// o Excel·lent. Provau els valors -1, 0, 4.9, 5, 6.9, 7, 8.9, 9 i 10.


let notes = [-1, 0, 4.9, 5, 6.9, 7, 8.9, 9, 10];


for(let i = 0; i<9; i++){
    if (notes[i] >=0 && notes[i] <=10){
        if(notes[i] <5){
            console.log(`Nota: ${notes[i]}. Suspès`);
        }else if(notes[i] <7){
            console.log(`Nota: ${notes[i]}. Bé`);
        }else if(notes[i] <9){
            console.log(`Nota: ${notes[i]}. Notable`);
        }else{
            console.log(`Nota: ${notes[i]}. Excelent`);
        }
    }else{
    console.log(`La nota ${notes[i]} no es vàlida`)
    }
}

// Activitat 2.2.2 FizzBuzz
// Recorreu els nombres de l’1 al 30. Mostrau Fizz si el nombre és múltiple de 3, Buzz si és múltiple
// de 5 i FizzBuzz si és múltiple de tots dos. En qualsevol altre cas, mostrau el nombre.

for(let i = 1 ; i<=30; i++){

    if(i%3 == 0 && i%5 == 0){
        console.log("FizzBuzz");
    }else if(i%3 == 0){
        console.log("Fizz");
    }else if(i%5 == 0){
        console.log("Buzz");
    }

}


// Activitat 2.2.3 Estadístiques d’una paraula
// A partir d’una paraula, mostrau-ne la longitud, la primera i darrera lletra, la versió en majúscules i
// el nombre de vocals. Feis la comparació de vocals sense distingir majúscules i minúscules.

const palabra = "Paleozoico";

let nVocales = 0;
let palabraLower = palabra.toLowerCase();
for(let i = 0; i<palabra.length; i++){
    if(palabraLower.charAt(i) == 'a' || palabraLower.charAt(i) == 'e' || palabraLower.charAt(i) == 'i' || palabraLower.charAt(i) == 'o' || palabraLower.charAt(i) == 'u' ){
        nVocales++;
    }
}

console.log(`
    Longitud: ${palabra.length}
    Primera letra: ${palabra.charAt(0)}
    Última letra: ${palabra.charAt(palabra.length-1)}
    Palabra en mayúsculas: ${palabra.toUpperCase()}
    numero de vocales: ${nVocales}
    `);

// Activitat 2.2.4 Menú amb switch
// Declarau una opció amb els valors crear, consultar, modificar o eliminar. Utilitzau switch per
// mostrar l’acció corresponent i un default per a opcions desconegudes.

let p;
    
p = Number(prompt('1. Crear - 2. Consultar - 3. Modificar - 4. Eliminar - Selecciona una opcion (1-4)'));
switch (p) {
    case 1:
        console.log('Accediendo a crear');
        break; 
    case 2:
        console.log('Accediendo a consultar');
        break;
    case 3:
        console.log('Accediendo a modificar');
        break;
    case 4:
        console.log('Accediendo a Eliminar');
        break;
    case 5:
        console.log('Saliendo');
        break;    

    default:
        console.log('Error');
        break;
}
    


// Activitat 2.2.5 Validador
// Desenvolupau un petit validador de nom d’usuari. Netejau els espais, exigiu entre 4 i 15
// caràcters, rebutjau espais interiors i comprovau amb un bucle que tots els caràcters siguin
// lletres, dígits, guió o guió baix. Mostrau amb un template literal si el nom és vàlid i, si no ho és, el
// motiu principal.

let p2 = prompt('Escribe una frase o palabra de longitud mínima 4 y longitud máxima 15');
let letrasValid = 'abcdefghijklmnñopqrstuvwxyz0123456789-_';
let isValid = true;

p2 = p2.trim();
let p2Low = p2.toLowerCase();
if(p2.length >=4 && p2.length <= 15){
    for(let i= 0; i < p2Low.length; i++){
        if(!letrasValid.includes(p2Low.charAt(i))){
            console.log(`Hay un carácter no válido: ${p2Low.charAt(i)}`)
            isValid = false;
        }
    }
    if(isValid){
        console.log(`El texto introducido (${p2}) es válido`);
    } else {
        console.log(`El texto introducido (${p2}) no es válido`);
    }
}else{
    console.log("Texto no válido");
}

