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
        return `Gerente : ${super.obtenerDetalles()} $departamento: ${this.departamento}`
    }
}


let gerente1= new Gerente("camilo", 500, "sistemas")
console.log(gerente1.obtenerDetalles())