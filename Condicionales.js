//ELSE IF


let a = 6;

if (a > 0){
    console.log("valor positivo")
}else if(a<0){
    console.log("numero negativo")
}else{
    console.log("el numero es cero")
}

//OPERADOR TERNARIO 

(a > 5) ? console.log(`el numero ${a} es mayor`) : console.log(`el numero es menor`)


//EJEMPLO MAYOR DE EDAD

const EDAD_ADULTO = 18;

let edadPersona = 10;


if(edadPersona >= EDAD_ADULTO)  {
    console.log(`la persona con edad ${edadPersona} es un adulto`)
}else{
    console.log(`la persona con edad ${edadPersona} no es adulto`);
}

//CONDICIONAL SWITCH 

let animal = 3

switch(animal){
    case 1: 
       console.log("al animal es un tigre")
       break;
    case 2:
        console.log("al animal es un leon")
        break;
    case 3:
        console.log("al animal es una pantera")
        break       
}