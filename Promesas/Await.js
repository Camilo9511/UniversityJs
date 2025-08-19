async function miFuncion(){
    let miPromesa= new Promise(resolver =>{
        resolver("promesa con await")
    });

    console.log(await miPromesa);
}

miFuncion()

//Promesas con await,async,settimeOut

async function miFuncion2(){
    let miPromesa2=  new Promise((resolver,rechazar)=>{
        setTimeout(() => {
            let exito = false
            if(exito){
                resolver("promesa exitosa")
            }
            else{
                rechazar("promesa fallida")
            }
        }, 3000);

        
    }) 

        try {
          console.log(await miPromesa2);
  }      catch (error) {
          console.log(error);
  }
}

miFuncion2()