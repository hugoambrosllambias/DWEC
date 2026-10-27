// Activitat 3.6

// 3.6.1 Desestructura un array con nombre, primer apellido y segundo apellido. Asigna un valor
// predeterminado al segundo apellido.

const persona = ["Angel", "Guimerà"];

const [primerNom, apellido1, apellido2 = "Pons" ] = persona;

console.log('Nombre completo:', primerNom, apellido1, apellido2);

// 3.6.2 Separa el primer elemento de un array y guarda el resto mediante rest.

const numeros = [72, 14, 58, 28, 95, 25];
const [primero, ...resto] = numeros;

console.log(`Array separado: \t Primer elemento: ${primero} \t Resto: ${resto}`);

// 3.6.3 Combina dos arrays y añade un elemento al principio y otro al final utilizando spread.
const array1 = ["Hola", "Primera", "Array"];
const array2 = ["Adiós", "Segunda", "Ultima"];
const arrayFusionada = ["Principio", ...array1, ...array2, "Final"];

console.log(`Primera array: ${array1} \t Segunda array: ${array2} \n\n Array fusionada: ${arrayFusionada}`);
// 3.6.4 Crea un objeto libro con título, autor, páginas y un método resumen() que muestre una
// frase descriptiva.
const libro = {
  titulo: "Els ocells morts",
  autor: "Gumersind Gomila",
  paginas: "79",
  resumen(){
    return `El libro llamado "${this.titulo}" tiene como autor a ${this.autor} y tiene un total de ${this.paginas} páginas.`;
  }
};

console.log(`
Titulo: ${libro.titulo},

Autor: ${libro.autor},

Páginas: ${libro.paginas},

Resumen: ${libro.resumen()}`);    
// 3.6.5 Crea un objeto contador con una propiedad valor y los métodos incrementar(),
// decrementar() y mostrar().
const contador = {
  valor: 100,
  incrementar(cantidad){
    this.valor += cantidad;
  },
  decrementar(cantidad){
    this.valor < cantidad ? console.log("El valor es menor a la cantidad a decrementar. No se puede realizar la acción") : this.valor -=cantidad;
  },
  mostrar(){
    console.log("Valor total:", this.valor);
  }
};

contador.mostrar();
contador.incrementar(100);
contador.mostrar();
contador.decrementar(101);
contador.mostrar();
contador.decrementar(100);
contador.mostrar();

// 3.6.6 Copia un producto utilizando spread, modifica su precio y comprueba que el original no se ha modificado.

const producto = {
  nombre: "Laptop gaming",
  precio: 560.00,
  stock: 21
};

const copiaProducto = {...producto};

console.log(`Antes del cambio de precio:
Precio del producto original: ${producto.precio} €\t\t Precio de la copia: ${copiaProducto.precio} €
`)
copiaProducto.precio = 540;
console.log(`Después del cambio de precio:
Precio del producto original: ${producto.precio} €\t\t Precio de la copia: ${copiaProducto.precio} €
`)