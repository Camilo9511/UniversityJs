//SUBCADENAS

let cadena = "hola mundo";
console.log(cadena.substring(0,4))

//CONVERTIR CADENA A NUMERO

let  cadena2 = "10";
let cadena3 = "20";

let suma = parseInt(cadena2) + parseInt(cadena3);
console.log(suma);

//COVERTIR DE NUMERO A CADENA

let a = 10;
let b = 20;

let string = a.toString()+b.toString()

console.log(string)

//VALOR ABSOLUTO

let numero = -9;

let valorAbsoluto = Math.abs(numero);

console.log(valorAbsoluto)

//REDONDEO Y TRUNCADO

let numero2 = 2.6;

console.log(Math.round(numero2));

let numero3 = 7.7

console.log(Math.trunc(numero3));