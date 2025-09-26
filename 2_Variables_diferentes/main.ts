//acepta cualquier tipo de variable
let variableAny:any;
variableAny='hola';
variableAny=55;
variableAny=true;

//no se sabe de que tipo es la variable
let variableDesconocida:unknown;
variableDesconocida='hola';
variableDesconocida=55;
variableDesconocida=true;
if (variableDesconocida==="string") {
    console.log(`La veriable de tipo unknown contiene el tipo string : ${variableDesconocida}`); 
}

//void
function logMensaje(mensaje:string):void{
    console.log(mensaje)
    
}
logMensaje("algo");

//neves es el tipo de dato que voy a estar retornando, en este caso la funcion nunca va a retornar nada
function throwEx(mensaje:string):never{
    throw new Error(mensaje);
    
}
throwEx("este es un error");
