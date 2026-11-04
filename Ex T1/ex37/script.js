// Crea una función importarProductos(textJSON) que devuelva un objeto
// { productos, errores }.
// El programa no debe interrumpirse si el texto es incorrecto.

// a. Captura los errores de sintaxis mediante try/catch.
// b. Comprueba que el elemento raíz sea un array.
// c. Valida cada registro: id entero y único, nombre no vacío, precio > 0 y stock entero ≥
// 0.
// d. Convierte los registros válidos en instancias de Producto.
// e. Añade a errores la posición y el motivo por el que se ha descartado cada registro.
// f. Prueba la función con JSON mal formado, un elemento raíz que no sea un array,
// identificadores duplicados y valores límite.
const productosTotales = [];

class Producto {
  constructor(id, nombre, precio, stock) {
    
    Producto.isValid(id, nombre, precio, stock);
    this.id = id;
    this.nombre = nombre;
    this.precio = precio;
    this.stock = stock;
    productosTotales.push(this);  
  }
  static isValid(id, nombre, precio, stock){
    const ids = productosTotales.map((p) => p.id);
    if(ids.includes(id)){
      throw new Error("No se puede repetir el ID");
    }
    if (!Number.isInteger(id))
      throw new TypeError("El id tiene que ser un valor entero");
    if (!nombre?.trim()) throw new Error("El nombre es obligatorio");
    if (precio <= 0) throw new RangeError("Precio incorrecto");
    if (stock < 0) throw new RangeError("Stock incorrecto");
    if (!Number.isInteger(stock)) throw new Error("El stock tiene que ser entero");
  }
  static nuevoProducto(datos) {
    return new Producto(datos.id, datos.nombre, datos.precio, datos.stock);
  }
}

const productos = importarProductos(
  '[ { "id": 1, "nombre": "Teclado", "precio": 80.00, "stock": 4}, { "id": 2, "nombre": "Ratón", "precio": 16.00, "stock": 14}, {"id": 3, "nombre": "Monitor", "precio": -120.00, "stock": 5}, {"id": 2, "nombre": "Alfombrilla", "precio": 15.00, "stock": 20}]',
);

console.log(productos);



function importarProductos(textJSON) {
  const objeto = { productos: [], errores: [] };
  try {
    const productos = JSON.parse(textJSON);
    if (!Array.isArray(productos)) {
      throw new Error("El texto JSON tiene que ser un array");
    } else {
      for (const producto of productos) {
        try {
          const nuevoProd = Producto.nuevoProducto(producto);
          objeto.productos.push(nuevoProd);
        } catch (error) {
          objeto.errores.push(error);
        }
      }

      return objeto;
    }
  } catch (error) {
    // console.error("JSON no valido o incorrecto.", error.message);
    objeto.errores.push(error);
    return objeto;
  }
}
