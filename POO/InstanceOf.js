class Empleados{
    constructor(nombre,salario){
        this.nombre = nombre;
        this.salario =salario;
    }

    obtenerDetalles(){
        return `Empleado: nombre: ${this.nombre}, salario: ${this.salario}`
    }
}

class Gerente extends Empleados{
    constructor(nombre, salario,departamento){
        super(nombre,salario)
        this.departamento = departamento
    }

    obtenerDetalles(){
        return `Gerente : ${super.obtenerDetalles()} departamento: ${this.departamento}`
    }
}

function imprimir(tipo){
     console.log( tipo.obtenerDetalles());
     if(tipo instanceof Gerente){
        console.log("es un objeto de tipo empleado")
     }
}
let empleado1 = new Empleados("camilo", 800);
let gerente1 = new Gerente("andrès",5000,"sistemas")


imprimir(empleado1)

