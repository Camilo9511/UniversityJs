//OBJECT CAR

let car = {
    model:2023,
    make: "ferrari",
    color: "black",

}

console.log(car);
console.log(car.model)

for (propiedad in car){
    console.log(propiedad)
    console.log(car[propiedad])
}

//MODIFICACION DE OBJETO CAR

car.city = "spain"
console.log(car)

delete car.model
console.log(car)

car.city="colombia"
console.log(car)

//OBJETO CONSTRUCTOR


function store (producto,cantidad,precio){
        this.producto = producto;
        this.cantidad = cantidad;
        this.precio = precio;
        this.total = function(cantidad,precio){
             return this.cantidad*this.precio
        }
}


let market = new store ("t-shirt",2, 34)
console.log(market)
console.log(market.total())


for (propiedad in market){
    console.log(propiedad)
    console.log(market[propiedad])
}

