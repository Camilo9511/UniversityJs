//RESIDUO

let numeroPar = 8;


if (numeroPar % 2 == 0){
    console.log(`el numero ${numeroPar} es par`);

}else{
   console.log("el numero es impar");
}

//POTENCIA 

let e = 2**3;

console.log(e)

//INCREMENTO Y DECREMENTO

let a = 0;

++a;

console.log(a)

//OPERADORES DE ASIGNACION


let s = 10;

s += 3;


console.log(s)

s-= 2;

console.log(s)

//VALOR DENTRO DE RANGO 

let minimo = 0;

let maximo = 5;

let numero = 6;

if(numero >= minimo && numero<=maximo){
    console.log( `el numero ${numero} se encuentra en el rango`)
}else{
    console.log(`el numero ${numero} no se encuentra en el rango`)
}