async function miFunction() {
    let exito = false;

    if(exito){
        return "saludos con promesa"
    }else{
        return "ocurriò un error"
    }
    
}

miFunction().then(valor => console.log(valor))
            .catch(error => console.log(error))