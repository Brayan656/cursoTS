import { Person } from "./Clases";

export class Empleado extends Person {
    public puesto: string;

    constructor(nombre: string, edad: number, estaVivo: boolean, puesto: string) {
        super(nombre, edad, estaVivo)
        this.puesto = puesto;
    }
    saludar() {
        return `Hola, trabajo como ${this.puesto}`;
    }
    
    obtenerInfo() {
        return `Tengo ${this.edad} años y trabajo como ${this.puesto}`;
    }
}