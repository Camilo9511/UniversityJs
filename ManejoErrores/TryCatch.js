"use strict"

try{

     x =10;
     throw "mi error";
}

catch(error){
    console.error(error);
}

finally{
    console.log("This block always executes, regardless of an error.");
}

console.log("Continuing with the rest of the code...");

//throw new Error("This is a custom error message.");

let resultado = "fff"

try{
    if(isNaN(resultado)){
        throw new Error("The result is not a number");
    }
}
catch(error){
    console.error("An error occurred:", error);
    console.log(error.name);
    console.log(error.message);
}