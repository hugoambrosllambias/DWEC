//Cojo los inputs con el id y los pongo en constantes
const enviarB = document.getElementById('enviarB');
const horaEntradaInput = document.getElementById('horaEntradaInput');
const horaSalidaInput = document.getElementById('horaSalidaInput');
const tipoDescuentoInput = document.getElementById('tipoDescuentoInput');


//hago un addEventListener del boton
enviarB.addEventListener('click', () =>{

    console.log("RESUM DE L'ESTACIONAMENT");

    //creo variables para ver si las horas son validas. horaXvalida es un boolean
    let hora1Valida = validacioHora(horaEntradaInput.value);
    let hora2Valida = validacioHora(horaSalidaInput.value);
    if(hora1Valida && hora2Valida){
        //imprimo las horas de entrada y salida
        console.log(`Entrada: ${horaEntradaInput.value}`);
        console.log(`Sortida: ${horaSalidaInput.value}`);
        
        //convierto a minutos las dos horas y las guardo en variables
        let hora1Min = convertirAMinuts(horaEntradaInput.value);
        let hora2Min = convertirAMinuts(horaSalidaInput.value);
        
        //hago la diferencia de minutos para obtener la duración del aparcamiento
        let duradaMinuts = calcularDurada(hora1Min, hora2Min);
        console.log(`Durada ${calcularDuradaHora(duradaMinuts)}`);

        //calculo el importe base (sin descuento) y lo pongo en una variable
        let importeBase = calcularImportBase(duradaMinuts);
        console.log(`Importe base: ${importeBase.toFixed(2)} €`);
        
        let descuento;
        let total;
        
        //Aplico el descuento dependiendo de la opción seleccionada
        if(tipoDescuentoInput.value === 'sinD'){
            //aplico descuento del 0%
            descuento = senseDescompte(importeBase);
            console.log(`Sin descuento: ${descuento.toFixed(2)} €`);
            total = calcularImportFinal(importeBase, senseDescompte(importeBase));
            console.log(`TOTAL: ${total.toFixed(2)} €`);
        }else if(tipoDescuentoInput.value === 'electrico'){
            //aplico descuento del 20%
            descuento = descompteElectric(importeBase);
            console.log(`Descuento vehiculo eléctrico: ${descuento.toFixed(2)} €`);
            total = calcularImportFinal(importeBase, descompteElectric(importeBase));
            console.log(`TOTAL: ${total.toFixed(2)} €`);
        }else{
            //aplico descuento del 30%
            descuento = descompteResident(importeBase);
            console.log(`Descuento residente: ${descuento.toFixed(2)} €`);
            total = calcularImportFinal(importeBase, descompteResident(importeBase));
            console.log(`TOTAL: ${total.toFixed(2)} €`);
        }
        
        //muestro la información de los cálculos
        console.log(`Duración total: ${duradaMinuts} min`)
        infoDuracion(duradaMinuts);
        console.log(`Importe base: ${importeBase.toFixed(2)} €`);

        //muestro el descuento que hay dependiendo de la opcion
        if(tipoDescuentoInput.value === 'electrico'){
            console.log(`Descuento del 20%: ${descuento.toFixed(2)} €`);
        }else if(tipoDescuentoInput.value === 'residente'){
            console.log(`Descuento del 30%: ${descuento.toFixed(2)} €`);
        }
        console.log(`Importe final: ${total.toFixed(2)} €`);
        

    }else{
        //Si no es valida la hora no se calcula nada, se muestra mensaje de error
        console.log(`Introduce horas válidas`)
    };
});

//funcion para validar la hora
function validacioHora(hora){
    //elimino espacios exteriores
    hora = hora.trim();
    
    //si la hora no tiene 5 carácteres no es válida
    if(hora.length !== 5){
        return false;
    }

    //si la hora no tiene en el tercer carácter ":" no es válida
    if(hora.charAt(2) !== ':'){
        return false;
    }
    //si los dos primeros numeros son mayores o iguales a 24 o menores que 0 no es válida
    if(Number(hora.slice(0,2)) >= 24 || hora.slice(0,2) <0){
        return false;
    }
    //si los dos ultimos numeros son mayores o iguales a 60 o menores que 0 no es valida
    if(Number(hora.slice(3,5)) >= 60 || hora.slice(3,5) <0){
        return false;
    }
    return true;
}


//funcion para convertir la hora a minutos
function convertirAMinuts(hora){
    //separo horas y minutos
    let horas = Number(hora.slice(0,2));
    let mins = Number(hora.slice(3,5));
    let minutosTot = 0;

    //paso las horas a minutos y le añado los minutos sobrantes
    minutosTot += horas * 60;
    minutosTot += mins;
    return minutosTot;
}

//funcion para calcular la duracion de estacionamiento (en minutos)
function calcularDurada(entrada,sortida){
    //si la entrada es menor que la salida entonces se hace una resta normal. Si no se le suma 24*60 (1 dia en minutos) a la salida y se le resta la entrada
    return entrada < sortida ? sortida - entrada : (sortida + 24*60) - entrada;
}

//funcion para calcular la duración en horas
function calcularDuradaHora(durada){
    let horas = 0;
    //mientras la duracion sea mayor a 60, se le resta 60 a la duracion y se suma una hora
    while(durada >60){
        durada -= 60;
        horas ++;
    }
    return `${horas}h i ${durada} min`;
}

//funcion para calcular el importe sin el descuento aplicado
function calcularImportBase(minuts){
    let preu;

    //si no pasa de 30 min es gratis
    if(minuts <=30){
        preu = 0;
    //si es menor a 120, se restan los 30 minutos gratis y se multiplica el resto por 0.03
    }else if(minuts <= 120){
        minuts -= 30;
        preu = minuts * 0.03;
    // si es menor a 300, se restan los 120 minutos, se calcula 90*0.03 (del anterior nivel) y se multiplica el resto por 0.02
    }else if(minuts <= 300){
        minuts -= 120;
        preu = 90 * 0.03;
        preu += minuts * 0.02;
    }else{
        minuts -= 300;
        preu = 90 * 0.03;
        preu += 180 * 0.02;
        preu += minuts * 0.01;
    }
    return preu;
}

//funcion para calcular el descuento
function senseDescompte(importBase){
    return importBase * 0;
}
//funcion para calcular el descuento
function descompteElectric(importBase) {
    return importBase*0.2;
}
//funcion para calcular el descuento
function descompteResident(importBase) {
    return importBase*0.3;
}
//funcion callback que utiliza las tres funciones anteriores para calcular el importe final
function calcularImportFinal(importBase, aplicarDescompte) {
    return importBase - aplicarDescompte;
}


//funcion para dar información sobre el precio y la duración
function infoDuracion(durada){
    console.log(`Primers 30 minuts:   0,00 €`);
    if(durada >30 && durada <=120){
        durada-=30;
        console.log(`Minuts 31-120:   ${durada} x 0,03 € = ${durada*0.03} €`);
    }else if(durada >120 && durada <=300){
        durada-=120;
        console.log(`Minuts 31-120:   90 x 0,03 € = ${(90 * 0.03).toFixed(2)} €`);
        console.log(`Minuts 121-300:   ${durada} x 0,02 € = ${(durada * 0.02).toFixed(2)} €`);
    }else if(durada>300){
        durada -=300;
        console.log(`Minuts 31-120:   90 x 0,03 € = ${(90 * 0.03).toFixed(2)} €`);
        console.log(`Minuts 121-300:   180 x 0,02 € = ${(180 * 0.02).toFixed(2)} €`);
        console.log(`Minuts 301-X:   ${durada} x 0,01 € = ${durada * 0.01} €`);
    }
}