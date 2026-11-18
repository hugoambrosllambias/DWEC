// Pràctica UD03 - Gestor de comandes

// Construir en consola el nucli d’una aplicació de comandes.
// Ha d’estar separat en classes i funcions pures, i ha de poder exportar i importar l’estat en JSON.

// Model de dades
const textInicial = '[{"id":101,"cliente":"Aina","estado":"pendent","lineas":[{"producto":"Teclado","precio":39.95,"cantidad":2}, {"producto":"Ratolí","precio":24.5, "cantidad":1}]},{"id":102,"cliente":"Biel","estado":"enviada","lineas":[{"producto":"Monitor","precio":189.9,"cantidad":1}]}]';


// Requisitos obligatorios
// ● Clase LiniaComanda con producto, precio y cantidad; método subtotal().
// ● Métodos estáticos desDeObjecte para reconstruir todas las instancias imbricadas.

class LiniaComanda {
  constructor(producto, precio, cantidad){
    
    LiniaComanda.isValid(producto, precio, cantidad);

    this.producto = producto;
    this.precio = precio;
    this.cantidad = cantidad;
  }
  subtotal(){
    return this.precio * this.cantidad;
  }
  static isValid(producto, precio, cantidad){
    if(!producto?.trim()) throw new Error ("El nombre del producto es obligatorio");
    if(precio <=0) throw new RangeError ("El precio debe ser superior a 0");
    if(cantidad < 0) throw new RangeError ("La cantidad debe ser igual o superior a 0");
    if(!Number.isInteger(cantidad)) throw new TypeError ("La cantidad debe de ser un numero entero");
  }
  static desDeObjeto(datos){
    return new LiniaComanda(datos.producto, datos.precio, datos.cantidad);
  }
};



// ● Clase Pedido con id, cliente, estado y líneas; métodos total(), totalUnitats() y resumen().
// ● Métodos estáticos desDeObjecte para reconstruir todas las instancias imbricadas.

class Pedido {
  constructor(id, cliente, estado, lineas){
    this.id = id;
    this.cliente = cliente;
    this.estado = estado;
    this.lineas = lineas.map((linea) => LiniaComanda.desDeObjeto(linea));
  }
    total(){
      // console.log((this.lineas[0].precio* this.lineas[0].cantidad) + (this.lineas[1].precio * this.lineas[1].cantidad));
      const total = this.lineas.reduce((acumulador, linea) =>{
        return acumulador += (linea.precio * linea.cantidad);
      }, 0); 
      return total;
    }
  totalUnitats(){
    const totalUnidades = this.lineas.reduce((acumulador, linea) => {
      return acumulador += linea.cantidad ;
    }, 0)
    return totalUnidades;

  }
  get resumen(){
    let resumen = `ID del pedido: ${this.id}\nCliente: ${this.cliente}\nEstado: ${this.estado}\nLineas: `;
    for(const linea of this.lineas){
      resumen = resumen + `\nProducto: ${linea.producto}\t Precio: ${linea.precio}\t Cantidad: ${linea.cantidad}\t Subtotal: ${linea.subtotal()}`; 
    }
    return resumen;
  }
  static isValid(id, client, estado, lineas){
    const ids = pedidosTotales.map((client) => client.id);
    if(ids.includes(id)){
      throw new Error ("No se puede repetir el id");
    }
    if(!client?.trim()) throw new Error ("El nombre del cliente es obligatorio");
    if(!estado?.trim()) throw new Error ("El estado es obligatorio");
    for(const linea of lineas){
      LiniaComanda.isValid(linea);
    }
  }
  static desDeObjeto(datos){
    return new Pedido(datos.id, datos.cliente, datos.estado, datos.lineas);
  }
};


// ● Función importarComandes(texto): parse seguro, validación y mensajes de error.

function importarPedidos(texto){
  const resultado = [];
  try{
    const pedidos = JSON.parse(texto);
    for(const pedido of pedidos){
      try{
        const nuevoPedido = Pedido.desDeObjeto(pedido);
        resultado.push(nuevoPedido);
      }catch(error){
        console.error(error);
      }
    }
  }catch(error){
    console.error("JSON no valido o incorrecto");
  }
  return resultado;
}

// ● afegirComanda, eliminarComanda y canviarEstat tienen que devolver arrays nuevos.

function anadirPedido(pedido){
    return [...pedidosTotales, pedido];
};

function eliminarPedido(id){
  const pedidos = pedidosTotales;
  const pedidosActualizados = [];
  for(const pedido of pedidos){
    if(pedido.id !== id){
      pedidosActualizados.push(pedido);
    }
  }
  return pedidosActualizados;
};

function cambiarEstado(pedidos, id, estado){

  return pedidos.map((p) =>{
    if(p.id === id){
      return new Pedido(p.id, p.cliente, estado, p.lineas);
    }
    return p;
  })
};

// ● Búsqueda por cliente, filtro por estado y ordenación por total sin mutar el original
function buscarCliente(pedidos, cliente){
  const pedidosCliente = pedidos.filter((p) =>{
    return p.cliente === cliente;
  })
  return pedidosCliente;
}

function filtroEstado(pedidos, estado){
  const pedidosEstado = [];
  for(const pedido of pedidos){
    if(pedido.estado === estado){
      pedidosEstado.push(pedido);
    }
  }
  return pedidosEstado;
}

function ordenacionTotal(pedidos) {
  return [...pedidos].sort((a, b) => b.total() - a.total());
}

// ● Informe con facturación total, pedido más caro, número de pedidos por estado y productos vendidos

function getInforme(pedidos) {
  const facturacionTotal = pedidos.reduce((acumulador, p) => acumulador + p.total(), 0);

  const ordenados = [...pedidos].sort((a, b) => b.total() - a.total());
  const pedidoMasCaro = ordenados[0];

  const pedidosPorEstado = {
    pendent: pedidos.filter((p) => p.estado === "pendent").length,
    enviada: pedidos.filter((p) => p.estado === "enviada").length,
  };

  const productosVendidos = pedidos.reduce((acumulador, p) => {
    for (const linea of p.lineas) {
      if (acumulador[linea.producto]) {
        acumulador[linea.producto] += linea.cantidad;
      } else {
        acumulador[linea.producto] = linea.cantidad;
      }
    }
    return acumulador;
  }, {});

  const clientes = pedidos.map((p) => p.cliente);

  return {
    facturacionTotal: facturacionTotal.toFixed(2) + " €",
    pedidoMasCaro: `${pedidoMasCaro.id} (${pedidoMasCaro.total().toFixed(2)} €)`,
    pedidosPorEstado,
    productosVendidos,
    clientes,
  };
}

// ● Exportación final con JSON.stringify(..., null, 2).


// Fases
// 1. Definís y probáis LiniaComanda con casos normales e incorrectos.
const lineas = [
  new LiniaComanda("Monitor", 150, 21),
  new LiniaComanda("Tablet", 210, 23),
  // new LiniaComanda(" ", 100, 49),
  // new LiniaComanda("Raton", 0, 70),
  // new LiniaComanda("Raton", 12.00, -1)
];

// 2. Definís Pedido y comprobáis los cálculos con reduce.
console.log("2. Definís Pedido y comprobáis los cálculos con reduce");
const pedidoPrueba = new Pedido(100, "Pere", "En progreso", [new LiniaComanda("Teclado", 60.50, 1), new LiniaComanda("Raton", 14, 1)]);
console.log("Con metodo Pedido.total()",pedidoPrueba.total());

const lineasPedidoPrueba = JSON.parse('[{"producte": "Teclado", "preu": 60.50, "quantitat": 1}, {"producte": "Raton", "preu": 14, "quantitat": 1}]');
console.log("Con reduce manual:", lineasPedidoPrueba.reduce((acumulador, pedido) =>{;
  return acumulador += (pedido.preu * pedido.quantitat);
},0))

// 3. Importáis el texto inicial y reconstruis instancias.
console.log("3. Importáis el texto inicial y reconstruis instancias.")
const pedidosTotales = importarPedidos(textInicial);
console.log(pedidosTotales);

// 4. Implementáis las operaciones inmutables una a una.
console.log("4. Implementáis las operaciones inmutables una a una.")

// añado un nuevo pedido. Esto lo devuelve en una nueva array, no modifica. Por eso es inmutable
console.log(anadirPedido(pedidoPrueba));

//elimino un pedido teniendo como referencia el id.
console.log(eliminarPedido(101));

//cambio el estado de un pedido poniendo, como variables de entrada, el id (para saber cual es el que quiero modificar) y el estado nuevo.

console.log(cambiarEstado(pedidosTotales, 101, "Enviado"))


// 5. Generáis los informes con map, filter, find, reduce y ordenación.

console.log("5. Generáis los informes con map, filter, find, reduce y ordenación.")

console.log(getInforme(pedidosTotales));

// 6. Exportáis, volvéis a importar y verificáis que se conservan datos y comportamiento.
console.log("6. Exportar y reimportar:");
const jsonExportado = JSON.stringify(pedidosTotales, null, 2);
console.log(jsonExportado);

const pedidosReimportados = importarPedidos(jsonExportado);
console.log("instanceof", pedidosReimportados.every((p) => p instanceof Pedido));
// Resultados de comprobación
// ● El pedido 101 suma 104,40 € y 3 unidades.
// ● El pedido 102 suma 189,90 € y es la más cara.
// ● La facturación total inicial es 294,30 €.
// ● El array inicial no cambia después de cambiar el estado de un pedido.
// ● Después de exportar e importar, cada elemento vuelve a ser instanceof Pedido.


// Ampliaciones opcionales
// ● Aplicar un descuento porcentual sin modificar las líneas originales.
// ● Agrupar la facturación por cliente con reduce.
// ● Evitar transiciones de sido ilógicas: un pedido cancelado no puede pasar a enviada.
// ● Crear un toJSON en Pedido para controlar exactamente la exportación.
// ● Implementar una función clonarMitjançantJSON y explicar por qué no es una copia general
// segura.