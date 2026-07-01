const prompt = require('prompt-sync')();
activo = true

while (activo){

    let numero1 = Number(prompt("Ingrese numero 1: "));
    let operacion = prompt("Ingresa el simbolo de la operacion (+,-,*,/): ");
    let numero2 = Number(prompt("Ingrese numero 2: "));

    if (operacion === "+"){
        let resultado = numero1 + numero2
        console.log(`El resultado de la suma es: ${resultado}`)
    }else if (operacion === "-"){
        let resultado = numero1 - numero2
        console.log(`El resultado de la resta es: ${resultado}`)
    }else if (operacion === "*"){
        let resultado = numero1 * numero2
        console.log(`El resultado de la multiplicacion es: ${resultado}`)
    }else if (operacion === "/"){
        if(numero2 == 0){
            console.log(`Operacion No valida`)
        }else{
            let resultado = numero1 / numero2
            console.log(`El resultado de la division es: ${resultado}`)
        }
    }else{
        console.log(`Signo no valido`)
    }

    let respuesta = prompt("¿Desea hacer otra operación? Responda SI/NO: ")

    if(respuesta === "NO"){
        activo = false
    }

}


