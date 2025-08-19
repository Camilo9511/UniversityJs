class Empleados{

      static contadorObjetosEmpelados = 0;
      constructor(name, lastname,age){
        this._name = name;
        this._lastname = lastname;
        this._age = age;
        Empleados.contadorObjetosEmpelados++ ;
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

      static saludar(){
         console.log("saudos desde metodo static")
      }

      static saludar2(empleado){
        console.log(empleado.lastName)
      }
 }


 let empleadoUno = new Empleados("camilo","mesa",40)

//no es posuble llamar un metodo static desde un objeto


 console.log(Empleados.saludar());

 Empleados.saludar2(empleadoUno)

 console.log(Empleados.contadorObjetosEmpelados)