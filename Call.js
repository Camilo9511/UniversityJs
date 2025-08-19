let animal1= {
    nombre : "lion",
    color: "red",
    descripcion : function(titulo,tel){
        return titulo + ": " + this.nombre + " "+ this.color + " "+ tel;
    }
}

let animal2 = {
    nombre : "jaguar",
    color: "black",
}


//USO DE CALL PARA USAR EL METODO DESCRIPCION

console.log(animal1.descripcion())

console.log(animal1.descripcion.call(animal2, "zoo", "5678"));
