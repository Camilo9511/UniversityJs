class Persona {
    constructor(nombre, apellido){
         this._nombre = nombre;
         this._apellido = apellido;
    }

    get nombre(){
        return this._nombre;
    }

    set nombre (nombre){
        this._nombre = nombre;
    }
}

let persona1 = new Persona("camilo", "mesa");
console.log(persona1)


let persona3 = new  Persona("jaime", "lara")
console.log(persona3)


//METODOS GET AND SET

console.log(persona1.nombre)
persona1.nombre = "jack"

console.log(persona1)

//HERENCIA

class Animal {
    constructor(nombre, color){
         this._nombre = nombre;
         this._color = color;
    }

    get nombre(){
        return this._nombre;
    }

    set nombre (nombre){
        this._nombre = nombre;
    }

    get color(){
        return this._color;
    }

    set color(color){
        this._color = color;
    }
}


let animal2 = new Animal("jaguar", "red")

console.log(animal2)

class Mamiferos extends Animal{
    constructor(nombre, color, city){
        super(nombre, color)
        this._city = city;
    }

    get city(){
        return this._city;
    }

    set city(city){
        this._city = city
    }
}

let zoo3 = new Mamiferos("lion","black", "madrid");

console.log(zoo3)
console.log(zoo3.nombre)