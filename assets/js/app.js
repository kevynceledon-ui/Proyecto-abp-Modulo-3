//Solicitar al usuario que ingrese un numero del 1 al 6 para realizar una operacion
let opciones;

let historial = [];
do {
    //esta "funcion es para que el usuario pueda elegir una operacion"
    //Me encontre al principio con un problema que al presionar f5, no reaccionaba y me mantenia en un bucle infinito, la solucion fue crear este if para que si el usuario presiona f5,esc, simplemente el boton de cancelar
    //tome el valor de null y se salga del bucle con el mensaje de alert "Nos vemos".
    let entrada = prompt("Elige una operacion:\n1. Sumar \n2. Restar\n3.Multiplicar \n4.Division \n5.Historial \n6.Salir");
    if (entrada === null) {
        opciones = 6;
    } else {
        opciones = parseInt(entrada);
    }
    //switch para evaluar las opciones del usuario, si es 1 calcular algo, 2 restar, 3 multiplicar, 4 dividir, 5 historial, 6 salir
    switch (opciones) {
        case 1: let resultadoSuma = calcularSuma(); //llama a la funcion calcularSuma y guarda el resultado
            if (resultadoSuma !== null) {
                historial.push(resultadoSuma) //agrega el resultado al historial
            }
            break; //detiene la funcion saliendo del switch
        case 2: let resultadoResta = calcularResta(); //llama a la funcion calcularResta y guarda el resultado
            if (resultadoResta !== null) { //SOLO GUARDAMOS SI EL RESULTADO NO ES "NULL", EN LA SUMA Y RESTA
                historial.push(resultadoResta) //agrega el resultado al historial
            }
            break;
        case 3: //Multiplicar
            let resultadoMultiplicacion = calcularMulti();
            if (resultadoMultiplicacion !== null) {
                historial.push(resultadoMultiplicacion)
            }
            break;
        case 4: let resultadoDivision = calcularDivi(); //dividir
            if (resultadoDivision !== null) {
                historial.push(resultadoDivision) //NOTA: no olvidar que la notacion de puntos se le de derecha a izquierda 
            }
            break;
        case 5: //Historial con foreach, recorre el historial y muestra cada resultado.
            historial.forEach(resultados => console.log(`operacion: ${resultados.operacion} | resultado: ${resultados.resultado}`));
            break;
        case 6: //Salir
            alert("Nos vemos");
            break;
        default: //Opción no valida
            alert("Opción no valida , ingresa un número del 1 al 6")
            break;
    }
}
while (opciones !== 6); // Se repite MIENTRAS la opcion sea diferente de 6.

//Esta funcion calcula la suma de dos numeros
function calcularSuma() {
    const numero = pedirNumeros("Ingresa un numero");
    if (numero === null) return null; //la funcion directa de este if es para que si el usuario cancela la operacion, no se ejecute el resto de la funcion así no de error o null dentro del historial
    //si el primero fue cancelado, no pedimos el segundo
    const num2 = pedirNumeros("Ingresa otro numero");
    if (num2 === null) return null; //si el segundo fue cancelado, no calculamos
    const suma = numero + num2;

    const objetoResultado = { //creamos un objeto con la operacion y el resultado para guardar en el historial
        operacion: "suma",
        resultado: suma
    };
    console.log("La suma es:" + suma);
    return objetoResultado;
}

//esta funcion es la resta de dos numeros 
function calcularResta() {
    const numero = pedirNumeros("ingresa un numero")
    if (numero === null) return null;
    const num2 = pedirNumeros("ingresa otro numero")
    if (num2 === null) return null;

    const resta = numero - num2;

    const objetoResultado = {
        operacion: "resta",
        resultado: resta
    };
    console.log("La resta es:" + resta);
    return objetoResultado;
}

function calcularMulti() {
    const numero = pedirNumeros("ingresa un numero")
    if (numero === null) return null;
    const num2 = pedirNumeros("ingresa otro numero")
    if (num2 === null) return null;

    const multiplicacion = numero * num2;

    const objetoResultado = {
        operacion: "multiplicacion",
        resultado: multiplicacion
    };
    console.log("La multiplicacion es:" + multiplicacion);
    return objetoResultado;
}


function calcularDivi() {
    const numero = pedirNumeros("ingresa un numero")
    if (numero === null) return null;
    const num2 = pedirNumeros("ingresa otro numero")
    if (num2 === null) return null;

    if (num2 === 0) {
        alert("No se puede dividir por 0")
        return null;

    }
    const division = numero / num2;
    const objetoResultado = {
        operacion: "division",
        resultado: division
    }
    console.log("la division es " + division);
    return objetoResultado;
}


//Se creo esta funcion para simplificar el codigo, ya que se repite en todas las operaciones y se puede reutilizar en cualquier operacion 
//En esta funcion se valida que el numero sea un numero y que no sea null
function pedirNumeros(mensaje) {
    //valida que el numero sea un numero
    let numero;
    do {
        //se pide el dato 
        let entrada = prompt(mensaje)
        if (entrada === null) {
            return null;
        }
        //Si no es "null" convertimos la entrada a numero entero
        numero = parseInt(entrada)

        //validamos que el numero sea realmente un numero
        if (isNaN(numero)) {
            alert("Debes ingresar un numero")
        }
    }
    while (isNaN(numero)); //mientra sea invalido se vuelve a preguntar.
    return numero;
}
