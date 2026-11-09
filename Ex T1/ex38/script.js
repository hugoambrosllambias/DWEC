// Activitat 3.8 Clase CuentaBancaria
class CuentaBancaria {
  // a. Define titular y saldo inicial en el constructor; valida los datos.
  constructor(titular, saldo) {
    
    CuentaBancaria.isValid(titular, saldo);
    this.titular = titular;
    this.saldo = saldo;


  }
  static isValid(titular, saldo){
    if(!titular?.trim()) throw new Error("El titular es obligatorio");
    if(saldo <= 0) throw new RangeError("El saldo tiene que ser mayor o igual a 0");

  }
  // b. Implementa los métodos ingresar, retirar y transferirA(otraCuenta,
  // importe).
  // c. Impide importes no positivos y retiradas sin saldo suficiente.
  ingresar(importe){
    if(importe <0){
      throw new RangeError("El importe no puede ser negativo");
    }
    this.saldo += importe;
  }
  retirar(importe){
    if(importe <0){
      throw new RangeError("El importe no puede ser negativo");
    }
    if(this.saldo < importe){
      throw new Error("No tienes suficientes fondos para retirar.");
    }
    this.saldo -= importe;
  }
  transferir(altreCompte, importe){
    if(importe <0){
      throw new RangeError("El importe no puede ser negativo");
    }
    if(this.saldo < importe){
      throw new Error("No tienes suficientes fondos para transferir.");
    }
    this.saldo -= importe;
    altreCompte.saldo += importe;
  }
  // d. Añade un getter resumen y un método toJSON que devuelva únicamente los datos que
  // quieras serializar.
  get resumen(){
    return `Titular: ${this.titular}\n Saldo: ${this.saldo} €`;
  }
  toJson(){
    return `{"titular": "${this.titular}", "saldo": ${this.saldo}}`;
  }
  static desDeObjeto(datos){
    return new CuentaBancaria(datos.titular, datos.saldo);
  }
}



const cuentas = [
  new CuentaBancaria("Pepe", 100),
  new CuentaBancaria("Gabriel", 200.50),
  new CuentaBancaria("Joaquin", 410.99)
]


// e. Crea tres cuentas, realiza operaciones y calcula el saldo total utilizando reduce.
cuentas[0].ingresar(101);
cuentas[1].retirar(102);
cuentas[1].retirar(90);
cuentas[2].transferir(cuentas[0], 100);

const saldoTotal = cuentas.reduce((acumulador, cuenta)=>{
  return acumulador += cuenta.saldo;
}, 0)
console.log(saldoTotal);


console.log(cuentas[0].resumen);
console.log(cuentas[1].resumen);
console.log(cuentas[2].resumen);
// f. Serializa las cuentas y reconstruye los objetos mediante un método estático
// desdeObjeto.

const cuentasJson = cuentas.map((cuenta) =>{
  return cuenta.toJson();
})

const datos = cuentasJson.map((dato) =>{
  return JSON.parse(dato);
});
// console.log(cuentas);
console.log(datos);

const nuevasCuentas = datos.map((cuenta) =>{
  return CuentaBancaria.desDeObjeto(cuenta);
})

console.log(nuevasCuentas);