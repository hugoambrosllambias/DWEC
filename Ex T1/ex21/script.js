const a = '8' + 2;
const b = '8' - 2;
const c = Boolean('false');
const d = Number('');
const e = 0 || 25;
const f = 0 ?? 25;
const g = 5 === '5';
const h = 5 == '5';


// 				        esperado			real
// const a = '8' + 2; |             10 (tipo string)	|   82 (tipo string)
// const b = '8' - 2; |             6 (tipo number)		|   6 (tipo number)
// const c = Boolean('false'); |    true (boolean)	    |   true (boolean)
// const d = Number(''); |          0 (number)			|    0 (number) 
// const e = 0 || 25; |             25					| 25 (number)
// const f = 0 ?? 25; |             0					| 0 (number)
// const g = 5 === '5'; |           false				| false (boolean)
// const h = 5 == '5'; |            true				| true (boolean)


console.log('a', a),
console.log(`'8' + 2. En vez de hacer la suma, se concatena y se queda como tipo string`);
console.log('b', b);
console.log(`'8' - 2. En este caso, al ser una resta, no lo toma como una concatenación (no usa el simbolo de +) y, por lo tanto, se realiza la operacion y se pasa a numero`);
console.log('c', c);
console.log(`Boolean('false'). Da true, porque 'false' es un string y es un truthy`);
console.log('d', d);
console.log(`Number(''). Da 0 porque '' (texto vacio) es un falsy`);
console.log('e', e);
console.log(` 0 || 25. Da 25 porque devuelve el primer truthy`);
console.log('f', f);
console.log(`0 ?? 25. Da 0 porque el 0 no es null o undefined`);
console.log('g', g);
console.log(`5 === '5'. Da false porque no es estrictamente igual. Uno es númerico y otro string`);
console.log('h', h);
console.log(`5 == '5'. Da true porque es igual (no estrictamente)`);

/*
Corregiu el programa perquè calculi 36 i utilitzi declaracions adequades: 
    var preu = '12'; 
    var quantitat = '3'; 
    var total = preu + quantitat; 
    console.log(total); 

*/


var preu = 12; 
    var quantitat = 3; 
    var total = preu * quantitat; 
    console.log(`total: ${total}`); 



/*
Activitat 2.1.3 Fitxa d’un producte 
Declarau amb const el nom i el preu d’un producte. Declarau amb let l’estoc. Simulau una venda 
de dues unitats, actualitzau l’estoc i mostrau un missatge amb un template literal. Afegiu una 
expressió booleana que indiqui si encara hi ha estoc. 
*/


const nom = 'Silla';
const preu2 = 20.99;

let stock = '24';

let unitatsComprades = 2;
let subtotal = 0;
for(let i = 0; i< unitatsComprades; i++){
    if(stock>=1){
    stock--;
    subtotal += preu2;
    console.log(`Comprando silla... Subtotal actual: ${subtotal}`);
    }else{
        console.log(`no queda más stock`);
    }
}
if(subtotal>0){
console.log(`Operación realizada con éxito... Subtotal: ${subtotal}`);
}else{
    console.log(`Operación fallida`);
}
/*
    Activitat 2.1.4 Fitxa d’un producte 
Creau ajuda.html i un botó a index.html. En clicar-lo, obriu l’ajuda en una finestra de 600 × 450. 
Detectau si el navegador la bloqueja. Identificau després window, document i location en cada 
context. 


El navegador no la bloquea
*/

const obrir = document.getElementById('obrir');

obrir.addEventListener('click', () =>  {
    const ventana = window.open('./ajuda.html', 'alerta', 'width=600, height=400');
    if(!ventana){   
        console.warn('El navegador ha bloquejat la finestra emergent');
    }
    console.log(`Window: ${window}, Document: ${document}, Location: ${location}`);
    console.log(`Window: ${ventana.window}, Document: ${ventana.document}, Location: ${ventana.location}`);
})
1
