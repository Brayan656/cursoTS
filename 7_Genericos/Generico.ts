function identity<T>(arg:T):T{
    return arg
}

let output1=identity<string>('hola');

class Caja<T> {
    contenido: T;
    
    constructor(valor: T) {
      this.contenido = valor;
    }
    
    obtenerContenido(): T {
      return this.contenido;
    }
  }
  
  let cajaDeString = new Caja<string>("libros");
  console.log("Contenido de la caja de string", cajaDeString.obtenerContenido());