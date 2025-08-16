//Funciones para las operaciones de la calculadora

function sumar(a, b){
    return a + b
}

function restar(a, b) {
    return a - b
}

function multiplicar(a, b){
    return a * b
}

function dividir(a, b){
    if(b === 0){
        console.log("no se puede dividir por 0")
    }
    return a / b
}

//funcion para recibir la respuesta del usuario y aplicar las funciones de las operaciones

function calcular(operacion, num1, num2){
    if(operacion === "sumar"){
        return sumar(num1, num2)
    } else if(operacion === "restar"){
        return restar(num1, num2)
    } else if(operacion === "multiplicar"){
        return multiplicar(num1, num2)
    } else if(operacion === "dividir"){
        return dividir(num1, num2)
    } else{"no existe esta operacion"}
}


const operacion = prompt("elije una operacion, sumar, restar, multiplicar o dividir.") //mensajes para el usuario y elegir una operacion

const numero = Number(prompt("ingrese el primer valor"))
const numero2 = Number(prompt("ingrese el segundo valor"))

const resultado = calcular(operacion, numero, numero2) //se crea una variable para guardar el resultado de la opreración

console.log("tu resultado es.." + resultado) // se muestra el resultado en la consola