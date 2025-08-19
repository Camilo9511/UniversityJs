function miFunction1(){
    console.log("Hola desde miFuncion1");
}

function miFunction2(){
    console.log("Hola desde miFuncion2");
}

miFunction1();
miFunction2();

//CALLBACKS

function imprimir(mensaje){
    console.log(mensaje)
}


function suma(a,b,functionCallBack){
    let resultado = a+b
    functionCallBack(resultado)
}

suma(5,5,imprimir)

//  SET TIME OUT

function miFuncion3(){
    console.log("saludo asincrono despues de 3 seg")
}

setTimeout(miFuncion3, 3000);//se ejecuta despues de 3 segundos