**Proyecto ABP Modulo 3**

*Realizado por: Kevin Celedón*

Esta aplicación permite al usuario realizar operaciones matematicas basicas como suma, resta, multiplicación y división, esta realizada con la version de js ES6(ECMAScript 6, 2015). Es una aplicacion sencilla y facil de utilizar solo al iniciar el proyecto mediante el archivo index.html mediante un navegador web iniciara con una ventanita de "prompt",dentro de esta ventana se le pedira al usuario que ingrese un numero del 1 al 6 para realizar una operacion,las cuales son operaciones basicas como suma, resta, multiplicación y división, ademas con una opción adicional que permite ver el historial de las operaciones realizadas, y otra funcion que permite cancelar la operacion y salir de la aplicacion.


**¿Que funciones ocupa la app?**

La aplicacion se divide en 2 tipos de funciones 
las funciones principales son las operaciones basicas como 

1. Suma (calcularSuma)
2. Resta (calcularResta)
3. Multiplicacion (calcularMulti)
4. Division (calcularDivi)

las funciones secundarias son las operaciones de pedir numeros y validarlos

1. **pedirNumeros (pedirNumeros)**

Esta es una funcion importante ya que me ayuda a simplificar el codigo y evita que se repita el mismo codigo en varias funciones, ademas de que me ayuda a validar que el numero sea un numero y que no sea null, si es null, se sale de la funcion y no se ejecuta el resto.

Varios de los metodos/funciones ocupados en el proyecto son nativos de JavaScript, como por ejemplo:

1. **prompt()**: Esta funcion se utiliza para pedirle al usuario que ingrese un numero, y devuelve el numero ingresado por el usuario.
2. **alert()**: Esta funcion se utiliza para mostrar un mensaje al usuario.
3. **parseInt()**: Esta funcion se utiliza para convertir un numero ingresado por el usuario a un numero entero.
4. **isNaN()**: Esta funcion se utiliza para validar que el numero ingresado por el usuario sea un numero.
5. **forEach()**: Esta funcion se utiliza para recorrer el historial de operaciones y mostrar cada resultado.


**¿Que validaciones tenemos en la app ?**

1. Validacion de tipo Dato (IsNan);
dentro de la funcion pedirNumeros, se valida que el numero ingresado por el usuario sea un numero, si no lo es, se muestra un mensaje de alerta y se vuelve a pedir el numero.

2.Validacion de Nulidad(Boton cancelar):

Esta validacion se realiza en todas las funciones principales y en la funcion pedirNumeros, si el usuario presiona el boton de cancelar, se sale de la funcion y no se ejecuta el resto.

3. Validacion lógica (Division por 0):

Esta validacion se realiza en la funcion calcularDivi, si el usuario intenta dividir por 0, se muestra un mensaje de alerta y se vuelve a pedir el numero.


**que menus tenemos en la app?**

La estructura base del menu principal es un bucle do while, el cual se repite mientras la opcion diferentea a 6.
El menu principal se divide en 2 tipos de opciones, las opciones principales son las operaciones basicas como suma, resta, multiplicacion y division, y las opciones secundarias son las operaciones de pedir numeros y validarlos.


**Como manejamos los errores en la app?**

No usamos try ni catch ya que estos son usados para manejar errores en tiempo de ejecucion, en este caso, los errores se usa el manejo logico de errores(control de flujo).

Cree alertas visuales mediante el uso de la funcion alert(), para mostrar mensajes al usuario en caso de errores logicos.

Implemente el uso de un retorno temprano para evitar errores o cancelaciones innecesarias.
Esto actua como un freno de emergencia que evita que el codigo siga ejecutandose y guarde datos inecesarios dentro del historial.
Gracias a estas validaciones, la aplicacion se comporta de manera correcta y segura y el historial se mantiene limpio.