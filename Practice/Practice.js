
//CADENA AL REVÈS
let cadena = "camilo";
for (let i = cadena.length - 1; i >= 0; i--) {
  console.log(cadena[i]);
}

//CONTAR VOCALES

let frase2 = "perrito"
let vocales = ["a","e","i","o","u"]
let contador=0;

for (i=0; i<frase2.length; i++){
    let letra = frase2[i];
    if(vocales.includes(letra)){
        contador ++
    }
   
}
console.log(`la frase ${frase2} tiene ${contador} vocales`)

//FRASE palindrome 

let cadena3 = "radar"


    let cadeanTres = "radar"

    if(cadena3 == cadeanTres){
        console.log("las frases son iguales")
    }
    else{
        console.log("las frases son diferentes")
    }


let cadena4= "camilo"

let newCadena = cadena4.substring(0,3)

console.log(newCadena)

//  CEAR CADENA Y DEVOLVER SIN UN CARACTER

let frase1 = "banana";

function removeChar(str, char) {
  return str.replace(new RegExp(char, 'g'), '');
}

console.log(removeChar(frase1, "a")); 


//FUNCTIONS
//Multiplicar por cinco

function multiplyFive(a){
     let resultado = a*5
     console.log(resultado)
}

multiplyFive()

//SALUDO PERSONALIZADO

function greet(str){
      let greeting = "Hola "+ " " + str
      console.log(greeting)
}

greet("Hanna")

//CALCULADORA DESCUENTO

function Discount(price,percentage ){
    let total = price - percentage
    console.log(total)
}

Discount(100,30)

//ACCESO A LUGAR MAYOR DE EDAD

function access(a){
    if(a >= 18){
        console.log("Hola, puedes ingresar")
    }
    else{
        console.log("lo siento, no puedes pasar")
    }
}

access(34)

//CONTAR DEL 0 AL 100 CON CICLO FOR

for(i=0; i<=100;i++){
    console.log(i)
}

//CONTAR NUMEROS PARES DEL 1 AL 100 CON CICLO FOR

for(numero4=0; numero4 <=100;numero4++){
    if(numero4%2 == 0){
        console.log(numero4)
    }
}

let storie = "valentina"


for(i=storie.length-1; i>=0; i--){
    console.log(storie[i])
}

//  PUPPY AGE CALCULATOR

let agePuppy = 7;

function AgeCalculator(a){
    let totalAge = a*agePuppy
     console.log(`el perrito tiene ${totalAge} años`)
}


AgeCalculator(2)

//TRINAGULO NUMERICO

