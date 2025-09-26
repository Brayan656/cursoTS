let nombres: string[] = [
    'nombre 1',
    'nombre 2',
    'nombre 3',
]
console.log(`Nombres:  ${nombres}`);
let esades: number[] = [
    789,
    789,
    789,
]
console.log(`edades:  ${esades}`);
let mixto: any[] = [
    'nombre 1',
    77,
    true,
]
console.log(`mixto:  ${mixto}`);


interface persona {
    nombre: string;
    edad: number;
    estaVivo: boolean;
}
let personas: persona[] = [
    { nombre: "nombre1", edad: 22, estaVivo: true },
    { nombre: "nombre2", edad: 22, estaVivo: false },
    { nombre: "nombre3", edad: 22, estaVivo: true },
]

//tupla SON ARREGLUOS QUE NO PUEDEN SER MODIFICADOS UNA VEZ CREADOS
let tupla: [string, number, boolean][] = [
    [ "nombre1", 22, true ],
    [ "nombre2", 22, false ],
    [ "nombre3", 22, true ],
]

let tupla1: [string, number, boolean];
tupla1=[ "nombre3", 22, true ]

let tupla2: [string, number, boolean][] = []
tupla2.push([ "nombre2", 22, false ])
tupla2.push([ "nombre4", 22, false ])
tupla2.push([ "nombre5", 22, false ])



//Enumaradores Permite el acotamiento de informacion, Es Decir, solo se permite usar los datos que le pertenecen al objeto
enum DiaDeLaSemana{
    lunes,
    martes,
    miercoles,
    jueves,
    vernes,
    sabado,
    domingo
}
let dia:DiaDeLaSemana=DiaDeLaSemana.lunes

console.log(dia);//repuesta = 0
console.log(DiaDeLaSemana[dia]);//respuesta = lunes

