class Car{
    constructor(name,brand,color,price){
        this._name = name;
        this._brand = brand;
        this._color = color;
        this._price = price
    }

    get name(){
        return this._name;
    }
    set name(name){
        this._name = name;
    }
    get brand(){
        return this._brand
    }
    set brand(brand){
        this._brand = brand;
    }
    get color(){
        return this._color;
    }
    set color(color){
        this._color = color
    }
    get price(){
        return this._price;
    }
    set price(price){
        this._price = price
    }

    toString(){
        return `Name: ${this._name} Brand: ${this._brand} Color: ${this._color} Price: ${this._price}`
    }
}

class Usuario{
    constructor(name,authorized){
        this._name = name;
        this._Cars = [];
        this._authorized = authorized;
    }

    get name(){
        return this._name
    }
    set name(name){
        this._name = name
    }
    get Cars(){
        return this._Cars
    }
    get authorized(){
        return this._authorized
    }
   
    AddCars(car){
        this._Cars.push(car)
    }

    driveAuthorized(authorized){
        this._authorized = authorized
        if(this._authorized == true){
            this._authorized = " esta autorizado para manejar"
        }
        else{
            this._authorized = "No esta autorizado para manejar"
        }
    }



    seeInfo(){
        return `El usuario ${this.name} alquila el siguiente vehiculo ${this._Cars} y ${this._authorized}`
    }



    
}

let car1 = new Car("bat", "ferrari","red", 234)
let usuario1 = new Usuario("Camilo")
usuario1.AddCars(car1)
usuario1.driveAuthorized(false)

console.log(usuario1.seeInfo())