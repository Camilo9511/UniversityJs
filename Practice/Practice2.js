let numero = 0
let veces = 0
let resultado;

for(let i=0; i<10; i++){
     numero++
     veces++
     let resultado = String(numero).repeat(veces)
     console.log(resultado)
}
     
//CDENA INVERTIDA

let cadena = "camilo"


for(i=cadena.length-1; i>=0; i--){
    console.log(cadena[i])
}

