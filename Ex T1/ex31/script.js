// Activitat 3.1 Analizador de números

// Diseña un programa que pida al usuario un número entero positivo y analice algunas de sus
// propiedades matemáticas.
// El programa debe comprobar que el valor introducido sea un número entero mayor que cero. Si
// no es válido, debe volver a pedirlo.

const numeroInput = document.getElementById('numeroInput');
const enviarButton = document.getElementById('enviarButton');
const errorMsg = document.getElementById('errorMsg');
let numero;

enviarButton.addEventListener('click', () =>{
    numero = numeroInput.value; 
    console.log(numero);
    if(numero<=0 || numero%1 != 0){
        errorMsg.style.display = "block";
    }else{
        errorMsg.style.display = "none";
    }

    console.log(`Has seleccionado el número ${numero}`);
    console.log(esPar(numero)? "Es par" : "Es impar");
    console.log(esPrimo(numero));
    divisoresNum = divisoresProp(numero);
    if(divisoresNum.length===0){
        console.log(`El número ${numero} no tiene divisores propios`)
    }else{
        console.log(`Los divisores de ${numero} son ${divisoresNum}`);
        console.log(`La suma de los divisores propios es de ${sumaDivisores(numero)}`);
        console.log(tipoNumero(numero, sumaDivisores(numero)));
    }
});

// Una vez validado, el programa debe indicar:
// ● Si el número es par o impar.
// ● Si es primo.
// ● Cuáles son sus divisores propios.
// ● La suma de sus divisores propios.
// ● Si es un número perfecto, abundante o deficiente.



function esPar(n) { return n%2 === 0; }

function esPrimo(n){
    for(let i = 2; i< (n/2); i++){
        if(numero % i === 0){
            return false;
        }
    }
    return true;
}

function divisoresProp(n){
    let divisores = "";
    for(let i = 1; i<=n/2; i++){
        if(n % i === 0){
            if(i === 1){
            divisores = divisores + i;
            }else{
                divisores = divisores + ', ' + i;
            }
        }
    }
    return divisores;
}

function sumaDivisores(divisores){
    let suma = 0;
    for(let i = 1; i<=divisores/2; i++){
        if(divisores % i === 0){
            suma += i;
        }
    }
    return suma;
}

function tipoNumero(num, suma){
    if(num > suma){
        return "Es un número deficiente";
    }else if(num < suma){
        return "Es un número abundante";
    }else{
        return "Es un número perfecto";
    }
}