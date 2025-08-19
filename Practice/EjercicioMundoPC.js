class DispositivoEntrada{
    constructor(tipoEntrada,marca){
        this._tipoEntrada = tipoEntrada;
        this._marca = marca
    }

    get tipoEntrada(){
        return this._tipoEntrada;
    }

    set tipoEntrada(tipoEntrada){
        this._tipoEntrada = tipoEntrada;
    }

    get marca(){
        return this._marca;
    }

    set marca(marca){
        this._marca = marca
    }
}

class Raton extends DispositivoEntrada{
    static contadorRatones = 0;
    constructor(tipoEntrada,marca){
        super(tipoEntrada,marca)
        this._idRaton =++Raton.contadorRatones

    }

    get idRaton(){
        return this._idRaton    
    }

    toString(){
        return `ID raton : ${this._idRaton} Marca: ${this._marca} Tipo de entrada: ${this._tipoEntrada}`
    }
}

class Teclado extends DispositivoEntrada{
    static contadorTeclados = 0;
    constructor(tipoEntrada,marca){
        super(tipoEntrada,marca)
        this._idTeclado =++Teclado.contadorTeclados

    }

    get idTeclado(){
        return this._idTeclado    
    }

    toString(){
        return `ID teclado : ${this._idTeclado} Marca: ${this._marca} Tipo de entrada: ${this._tipoEntrada}`
    }
}

class Monitor {
    static contadorMonitores = 0;
    constructor( marca, tamaño){
       this._idMonitor = ++Monitor.contadorMonitores;
       this._marca = marca;
       this._tamaño = tamaño;

    }

    get idMonitor(){
        return this._idMonitor;
    }

    get marca(){
        return this._marca;
    }

    set marca( marca){
        this._marca = marca;
    }

    get tamaño(){
        return this._tamaño;
    }

    set tamaño(tamaño){
        this._tamaño = tamaño
    }

    toString(){
        return `ID monitor : ${this._idMonitor} Marca: ${this._marca} tamaño: ${this._tamaño}`
    }
}

class Computadora {
    static contadorComputadoras = 0;

    constructor(nombre,monitor,teclado, raton){
        this._idComputadora = ++Computadora.contadorComputadoras;
        this._nombre = nombre
        this._monitor = monitor
        this._teclado = teclado
        this._raton = raton
    }

    get idComputadora(){
       return this._idComputadora;
    }

    get nombre(){
       return this._nombre;
    }

    set nombre(nombre){
        this._nombre = nombre
    }
    
    get monitor(){
       return this._monitor
    }

    get teclado(){
       return this._teclado
    }

    get raton(){
       return this._raton
    }


    toString(){
        return `ID computadora : ${this._idComputadora} Nombre: ${this._nombre} Monitor: ${this._monitor} Teclado: ${this._teclado} Raton: ${this._raton}`
    }

}
let monitor1 = new Monitor("hp", 34)
let raton1 = new Raton("alambrico", "samsung")
let teclado1 = new Teclado("Inalambrico", "lg")
let computadora1 = new Computadora("estatica",monitor1,teclado1,raton1)
console.log(computadora1.toString())

let monitor2= new Monitor("asus",23)
let computadora2 = new Computadora("monster",monitor2)
console.log(computadora2.toString())


class Orden {
    static contadorOrdenes = 0;
    constructor(idOrden){
        this._idOrden = ++Orden.contadorOrdenes;
        this._computadoras = [];

    }

    get idOrden(){
        return this._idOrden;
    }

    agregarComputadora(computadora){
        this._computadoras.push(computadora);
    }

    mostrarOrden(){
        return `ID orden : ${this._idOrden} Computadora: ${this._computadoras}`;
    }
}

let orden1 = new Orden();

orden1.agregarComputadora(computadora1);
console.log(orden1.mostrarOrden())

let orden2 = new Orden();
orden2.agregarComputadora(computadora1)
console.log(orden2.mostrarOrden())