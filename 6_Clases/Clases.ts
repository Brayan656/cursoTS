export class Person {
    nombre: string;
    edad: number;
    estaVivo: boolean;

    constructor(nombre:string,edad:number,estaVivo:boolean) {
        this.nombre=nombre
        this.edad=edad
        this.estaVivo=estaVivo
    }
    public saludar(): string {
        return `Hola, me llamo ${this.nombre}`;
    }
    
    protected obtenerEdad(): number {
        return this.edad;
    }
    
    private EstaVivo(): boolean {
        return this.estaVivo;
    }
}

/**
 * Modificadores de acceso:
 * 
 * Public       //Acceso libre
 * Protected    //Accesible solo desde la clase y las sub clases
 * Private      //Solo se puede accedenr dentro de la misma clase
 */


