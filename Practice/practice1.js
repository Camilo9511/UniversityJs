//GESTION DE LIBROS EN BIBLIOTECA

class Libro{
    constructor(titulo,autor,anioPublicacion,disponible){
        this._titulo = titulo;
        this._autor = autor;
        this._anioPublicacion = anioPublicacion;
        this._disponible = disponible;
    }

    get titulo(){
        return this._titulo;
    }
    set titulo (titulo){
        this._titulo = titulo;
    }
    get autor(){
        return this._autor;
    }
    set autor(autor){
        this._autor = autor;
    }
    get anioPublicacion(){
        return this._anioPublicacion;
    }
    set anioPublicacion(anioPublicacion){
        this._anioPublicacion = anioPublicacion;
    }

    get disponible(){
        return this._disponible;
    }
    set disponible(disponible){
        this._disponible = disponible;
    }

    toString(){
        return `Titulo: ${this._titulo} Autor: ${this._autor} Anio: ${this._anioPublicacion}`
    }
}

class Usuario{
    constructor(nombre){
        this._nombre = nombre;
        this._librosPrestados = [];
      
        
    }

    get nombre(){
        return this._nombre;
    }
    set nombre(nombre){
        this._nombre = nombre;
    }

    get librosPrestados(){
       return this._librosPrestados
    }

    prestarLibro(libro){
        if(libro.disponible == true){
           this._librosPrestados.push(libro);
           libro.disponible = false;
        }else{
            console.log("el libro no esta disponible")
        }

    }
    mostrarUsuario(){
        return `Usuario: ${this._nombre}  ${this._librosPrestados} `
    }

   devolverLibro(libro){
    let index = this._librosPrestados.indexOf(libro);
    if (index !== -1) {
        this._librosPrestados.splice(index, 1);
        libro.disponible = true;
    }
  }
}

let libro1 = new Libro("women", "garcia", 2011, true)
console.log(libro1)

let usuario1 = new Usuario("camilo")

usuario1.prestarLibro(libro1)

console.log(usuario1.mostrarUsuario())


