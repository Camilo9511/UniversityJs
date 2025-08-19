class empleados{
      constructor(name, lastname,age){
        this._name = name;
        this._lastname = lastname;
        this._age = age;
        this.nombreEdad = function(){
            return this._name + " "+ "tiene " + this._age+ " "+ "Años"
        }
      }

      get name(){
        return this._age
      }

      set name (name){
        this._name = name
      }

      get lastname(){
        return this._lastname
      }

      set lastname(lastName){
        this._lastname = lastName
      }
      
      get age(){
        return this._age
      }

      set age(age){
        this._age = age
      }
}


let empleadoUno = new empleados ("camilo","mesa",34)

console.log(empleadoUno)
console.log(empleadoUno.nombreEdad())

let empleadoDos = new empleados("carla","lopez", 26)
console.log(empleadoDos)


class empresa extends empleados{
      constructor(name,lastName,age,companie){
        super(name, lastName,age,companie)
        this._companie = companie;
       
      }

      get companie(){
        return this._companie
      }

      set companie(companie){
        this._companie = companie
      }

}

let empresaUno = new empresa ("mari","rios",34,"cocacola")

console.log(empresaUno)
console.log(empresaUno.age)
console.log(empresaUno.nombreEdad())

empresaUno.companie = "pepsi"
console.log(empresaUno.companie)


//CLASE SHAPE

class Shape{
    constructor(forma,sides,sideLenght){
        this._forma= forma;
        this._sides = sides;
        this._sideLenght= sideLenght;
        this.calcPerimeter = function(){
            return this._sides * this._sideLenght
        }


        }

        get forma(){
            return this._forma
    }
        set forma (forma){
            this._forma = forma
        }

        get sides(){
            return this._sides
        }

        set sides(sides){
            this._sides = sides
        }

        get sideLenght(){
            return this._sideLenght
        }

        set sideLenght(sideLenght){
            this._sideLenght = sideLenght
        }


}

let formaUno = new Shape("cuadrado", 4, 6)
console.log(formaUno)
console.log(formaUno.calcPerimeter())


//CLASE DOG

class Dog {
    constructor(name) {
        this._name = name;
        this.introduce = function(){
            
            return `this is ${this._name}`
        }
    }

    get name(){
        return this._name
    }

    set name (name){
        this._name = name
    }
    
}

let puppy = new Dog ("spar")

console.log(puppy)

console.log(puppy.introduce())


class mascotas{
    constructor(nombre){
      this._nombre = nombre;
    }

    get nombre(){
      return this._nombre
    }
    set nombre(nombre){
      this._nombre = nombre
    }

    hacerSonido(){
      return `el ${this._nombre} puede hacer un sonido`
    }
}

let animalUno = new mascotas("gato")

console.log(animalUno)
console.log(animalUno.hacerSonido())


class perro extends mascotas{
  constructor(nombre,raza){
    super(nombre,raza)
    this._nombre = nombre;
    this._raza = raza;
  }

  get raza(){
    return this._raza
  }

  set raza(raza){
    this._raza=raza
  }
}

let perroUno = new perro ("snuppy","belga")
console.log(perroUno)
console.log(perroUno.hacerSonido("snuppy"))


for(propiedad in perroUno){
   console.log(propiedad)
   console.log(perroUno[propiedad])
}
