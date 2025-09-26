interface Persona {
    nombre: string;
    edad: number;
    estaVivo: boolean;
}

let persona: Persona = {
    nombre: "nombre1",
    edad: 22,
    estaVivo: true
};
let persona2: Persona[] = [
    { nombre: "nombre1", edad: 22, estaVivo: true },
    { nombre: "nombre2", edad: 22, estaVivo: false },
    { nombre: "nombre3", edad: 22, estaVivo: true },
]

//--------------------------------------

interface Sumar {
    (a: number, b: number): number;
}
let sum: Sumar = (a: number, b: number): number => {
    return a + b;
}

//--------------------------------------

interface Direccion {
    calle: string
    numero: number
    ciudad?: string
}
let dir: Direccion = {
    calle: 'mmmm',
    numero: 22,
    //ciudad:'333'
}

//Read Only
interface Persona2 {
    readonly nombre: string;
    readonly edad: number;
    readonly estaVivo: boolean;
}
let per: Persona2 = {
    nombre: "nombre1",
    edad: 22,
    estaVivo: true
}
// Esto generará un error
//per.nombre = "Marce"; // Error: No se puede asignar a 'nombre' porque es una propiedad de solo lectura


//interfaces extendidad
interface Empleado extends Persona2 {
    puesto:string;
}
let empleado: Empleado = {
    nombre: "nombre1",
    edad: 22,
    estaVivo: true,
    puesto:'puesto 1'
}