function ImprimeMensaje(mensaje: string): void {
    console.log(mensaje);

}
ImprimeMensaje('hola');

function sumar(numero1: number, numero2: number) {
    return numero1 + numero2
}
//Parametros obcionales
function saludar(nombre: string, saludo?: string): string {
    if (saludo) {
        return `${saludo}, ${nombre}!`;
    } else {
        return `Hola, ${nombre}`;
    }
}

console.log(saludar("Amin"));
console.log(saludar("Amin", "Buenos días"));

//Parametros Multiples
//los tes puntos en la variable numero significan que cada numero que ingrese en el llamado de la funcion, se van a almacenar en un arreglo
function sumarTodos(...numeros: number[]): number {
    return numeros.reduce((acumulador, valor) => acumulador + valor, 0);
    //reduce es una forma de interactuar con cada uno de los elementos del arreglo y devuelve un solo valor
}

console.log(`El resultado de sumar todos es ${sumarTodos(1, 2, 3, 4, 5)}`);

//valores por defecto

function despedir(nombre: string, despedida: string = "Adiós"): string {
    return `${despedida}, ${nombre}`;
}

console.log(despedir("Amin"));
console.log(despedir("Amin", "Hasta luego"));