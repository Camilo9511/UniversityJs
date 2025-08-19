//FUNCION OPERACION ARITMETICA

function Operar(mensaje){
     console.log(mensaje);
}

function Operacion(a,b,callBack){
     let suma = a+b
     let resta = a-b
     callBack(resta)
}

Operacion(5,10,Operar)

//Transformar texto
function Imprimir(mensaje){
    console.log(mensaje.toUpperCase());
}

function Transformar(mensaje,callBack){
    let cadena = mensaje
    callBack(cadena)

}

Transformar("camilo", Imprimir)

//verificar si es par o impar

function verificarNumero(a){
    if(a % 2 == 0){
        console.log("el numero es par")
    }else{
        console.log("el numero es impar")
    }
}

function Numero(a,callBack){
     callBack(a)
}

Numero(21,verificarNumero)

//Saludar


function Saludar(mensaje){
    console.log(`Hola ${mensaje}`);
}


function Saludo(mensaje, callBack){
    let cadena = mensaje;
    callBack(cadena)

}

Saludo("camilo", Saludar)

setTimeout(Saludar,3000)

//  Funcion cadena al revès
function cadenaAlreves(mensaje){
      
      for(let i=mensaje.length-1;i>=0;i--){
         console.log(mensaje[i])
      }
}

function Cadena1(mensaje,callBack){
       callBack(mensaje)
}

Cadena1("camilo",cadenaAlreves)

//Funcion conteo vocales

const vocales = ["a","e","i","o","u"]

let contador = 0;
function Vocales(mensaje){
      for(let i=0; i<mensaje.length;i++){
          let letra = mensaje[i];
          if(vocales.includes(letra)){
             contador++
          }
          
      }
    console.log(`el mensaje tiene ${contador} vocales`)
}

function ContadorVocales(mensaje,callBack){
         callBack(mensaje)
}

ContadorVocales("maria",Vocales)

