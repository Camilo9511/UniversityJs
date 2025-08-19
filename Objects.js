//OBJETOS

let persona = {
    name: "camilo",
    lastName: "mesa",
    age: 29,
    city: "Medellin",
    nombreCompleto : function(){
        return this.name + " " + this.lastName;
    }

}

console.log(persona.nombreCompleto())
//AÑADIR NUEVAS PROPIEDADES
persona.telefono = "345"

console.log(persona)

//MODIFICAR PROPIEDADES
persona.age = 34

console.log(persona)

//ELIMINAR PROPIEDADES

delete persona.telefono
console.log(persona)

//CREAR CON NEW 
let persona2 = new Object();

persona2.name = "Andrès";
persona2.lastName = "Lopez";
persona2.adress = "calle 23";
persona2.telefono = 3214567890;
persona2.maneja = true
persona2.drive = function(){
    if(persona2.maneja==true){
        console.log(`la persona puede manejar`)
    }
    return this.maneja
}

console.log(persona2.drive())


//RECORRER CON EL FOR IN

for(propiedad in persona2){
    console.log(propiedad)
    console.log(persona2[propiedad])
}

//AGREGAR Y ELIMINAR PROPIEDADES DE OBJETO

persona2.estudia = true

console.log(persona2)

//FORMAS DE IMPRIMIR UN OBJETO

//CONCATENAR

console.log(persona2.name + ", " + persona2.lastName)


//METODO VALUES


let personaArray = Object.values(persona2);
console.log(personaArray)

//  personaString

let personaString = JSON.stringify(persona2);
console.log(personaString)

//METODO OBJETO CONSTRUCTOR GET AND SET

/* 
let persona = {
    name: "camilo",
    lastName: "mesa",
    age: 29,
    idioma: "es",
    get lang(){
        return this.idioma.toUpperCase();
    },

    set lang(lang){
        this.idioma = lang.toUpperCase
    },
    city: "Medellin",
    get nombreCompleto () {
        return this.name + " " + this.lastName;
    }

}

console.log(persona.lang)

persona.lang = "en" */

//OBJETO CONSTRUCTOR 

function Animal(name, color,genre){
    this.name = name;
    this.color = color;
    this.genre = genre;
    this.complet = function(){
        return this.name + " color " + this.color;
    }
}

let zoo = new Animal ("jaguar", "yellow","male");
console.log(zoo)

let zoo2 = new Animal ("hippo", "gray", "female")
console.log(zoo2)

zoo.name = "lion"

console.log(zoo)
console.log(zoo.complet())


//PROTOTYPE

Animal.prototype.tel = "";

zoo.tel = "4444"
zoo2.tel = "2222"
console.log(zoo)
console.log(zoo2)