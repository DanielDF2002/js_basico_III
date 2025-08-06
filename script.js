// Números
// Ejercicio 1
function suma(a,b){
    return a + b;
}

resultado= suma(1, 2);
console.log("La suma es", resultado);

// Ejercicio 2
function resta(c, d){
    return c - d;
}
resultado= resta(4, 4);
console.log("La resta es", resultado)

//Ejercicio 3
function producto(e, f){
    return e*f;
}
resultado= producto(2, 3);
console.log("El producto es", resultado)

//Ejercicio 4
function division(g, h) {
    return g/h;
}
resultado= division(3, 4);
console.log("La division es", resultado)

//Ejercicio 5
function elevarpotencia(a,b) {
    return a**b;
}
resultado= elevarpotencia(5,3)
console.log("El resultado es", resultado)

//Ejercicio 6
function restodivision(a,b) {
    return a % b;
}
resultado= restodivision(7,8);
console.log("El resto de la division es", resultado)

//Ejercicio 7
function raizcuadrda(a) {
    return Math.sqrt(a);
}
resultado= raizcuadrda(50);
console.log("El resultado de la raiz cuadrda es", resultado)

//Ejercicio 8
function valor_absoluto(numero){
    if (numero < 0)
        return -numero
    else
        return numero
}
//Ejercicio 9
function numeroredondeado(a) {
    return round(a)
}
console.log("RedondearAlEnteroMasCercano",(3,2));
console.log("RedondearAlEnteroMasCercano",(3,8));
//Ejercicio 10
function numeroaleatorio() {
    return Math.random();
}
console.log(numeroaleatorio());

//Letras
//Ejercicio 1
function concatenacion(texto1,texto2) {
    return texto1+texto2;
}
let texto1= prompt("Escribe el primer texto");
let texto2= prompt("Escribe el segundo texto");
let resultadocon= texto1+texto2;
console.log("El resultado de la concatenacion de", texto1,"y de",texto2,"es",resultadocon)

//Ejercicio 2
function obtenerLongitud(cadena) {
  return cadena.length;
}
console.log("El resultado es",obtenerLongitud("Hola soy Daniel"));

//Ejercicio 3
function cambiomayus(text) {
    return text.toUpperCase();
}
console.log("El resultado es", cambiomayus("hola"))

//Ejercicio 4
function cambiominus(text) {
    return text.toLowerCase();
}
console.log("El resultado es", cambiominus("HOLA"))

//Ejercicio 5
function caracterposicion(text, indice) {
    return text.charAt(indice);
}
let resultadoc= caracterposicion("Hola", 3);
console.log("El resultado es",resultadoc)

//Ejercicio 6
function invertir(text) {
    return text.split("").reverse().join("");
}
let resultadoi= invertir("Hola");
console.log("El resultado es", resultadoi)

//Ejercicio 7
function cantcaract(text, caracter) {
    return text.split(caracter).length -1;
}
console.log(cantcaract("papalla","p"))

//Ejercicio 8
function sinespacios(text) {
    return text.replace(/\s/g, "")
}
console.log(sinespacios("hola que tal"))

//Ejercicio 9
function esPalindromo(texto) {
  let invertido = texto.split('').reverse().join('');
  return texto === invertido;
}
console.log(esPalindromo("oso"))

//Ejercicio 10
function capitalizarPalabras(texto) {
  return texto.replace(/\b\w/g, letra => letra.toUpperCase());
}
console.log(capitalizarPalabras("hola"))

//Arrays
//Ejercicio 1
function sumarElementos(array) {
  let suma = 0;
  for (let i = 0; i < array.length; i++) {
    suma += array[i];
  }
  return suma;
}

const numeros = [1, 2, 3, 4, 5];
const sumaTotal = sumarElementos(numeros);
console.log(sumaTotal);

//Ejercicio 2
function promedioarray(arr) {
  let suma = 0;
  for (let i = 0; i < arr.length; i++) {
    suma += arr[i];
  }
  return suma / arr.length;
}
const array= [1,2,3,4,5];
const promedio= promedioarray(array);
console.log("Promedio de los elementos de array es", promedio)

//Ejercicio 3
function arrayascendente(array) {
    return array.slice(). sort((a,b) => a-b);
}
const numeross= [2,4,1,5,9];
const ordenados= arrayascendente(numeross);
console.log("El resultado es", ordenados)

//Ejercicio 4
function filtrarMayoresQue(arr, numero) {
  return arr.filter(elemento => elemento > numero);
}

const numeros2 = [1, 5, 10, 15, 20, 25];
const numeroFiltro = 10;
const mayores = filtrarMayoresQue(numeros, numeroFiltro);
console.log(mayores);

//Ejercicio5 
function combinarArrays(array1, array2) {
  return array1.concat(array2);
}

const array1 = [1, 2, 3];
const array2 = [4, 5, 6];
const arrayCombinado = combinarArrays(array1, array2);

console.log(arrayCombinado); 
console.log(array1); 
console.log(array2);

 //Ejercicio 6
 function NumMax(array) {
  if (array.length === 0) {
    return null; 
  }
  let max = array[0];
  for (let i = 0; i < array.length; i++) {
    if (array[i] > max) {
      max = array[i];
    }
  }
  return max;
}
const numero=[2,5,3,2,5];
const maximo= NumMax(numero);
console.log("El resultado es", numero)

//Ejercicio 7
function NumMin(array) {
    if(array.length ===0){
        return null;
    }
    let min = array[0]; 
    for(let i = 0; i < array.length; i++){
        if ( array[i] < min){
            min = array[i];
        }
    }
    return min;
}
const numerosss= [2,4,5,3,4];
const min= NumMin(numerosss);
console.log("El resultado", min)

//Ejercicio 8
function cont(array,elemento) {
    let contador=0;
    for(let i=0; i<array.length; i++){
        if(array[i] === elemento){
            contador++
        }
    }
    return contador;
}
const array3= [2,3,2,4,5,1];
const resultado1= cont(array3,2);
console.log("Las veces que aparece el 2", resultado1)

//Ejercicio 9
function contOcurrencias(array, elemento) {
    let contador = 0;
    for (let i = 0; i < array.length; i++) {
        if (array[i] === elemento) {
            contador++;
        }
    }
    return contador;
}
const numeros1 = [1, 2, 3, 4,5];
const resultado2 = contOcurrencias(numeros, 2);
console.log("Cantidad de veces que aparece el 2:", resultado2);


//Ejercicio 10
function arrayreves(array) {
    return array.slice().reverse(); 
}

const original = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const invertido = arrayreves(original);

console.log("Original:", original);
console.log("Invertido:", invertido);

//Objetos Literales.
//Ejercicio 1
function objetoliteral(objeto1) {
    return objeto1.nombre;
}
const persona= {
    nombre: "Daniel",
    Apellido: "Dominguez",
    Edad: 23
};
const resultado3= objetoliteral(persona);
console.log("El resultado es", resultado3);

//Ejercicio 2
function valorpropiedad(propiedad,num) {
    propiedad.edad= num;
}
const persona1= {
    Nombre: "Jesus",
    edad: 54
}
const resultado4= valorpropiedad(persona1,22)
console.log(persona1)

//Ejercicio 3
function ValorInicial(propiedad,texto) {
    propiedad[texto]= null;
}
const persona2 = {
    Nombre: "Felipe",
    edad: 44
}
ValorInicial(persona2, "dirreción");
console.log("El resultado es", persona2)

//Ejercicio 4
function EliminarPropiedad(propiedad,texto) {
    delete propiedad[texto];
}
const persona3 = {
    Nombre:"Javier",
    edad: 33,
    Apellido: "Maroto"
};
EliminarPropiedad(persona3,"Apellido");
console.log("El resultado", persona3)

//Ejercicio 5
function contpropiedades(propiedad) {
    return Object.keys(propiedad).length;
}
const persona4={
    Nombre: "Antonio",
    edad: 24,
    Ciudad: "Valladolid"
}
const cantidad = contpropiedades(persona);
console.log("Cantidad de propiedades:", cantidad);

//Ejercicio 6
function devolver(propiedad, texto) {
    return propiedad.hasOwnProperty(texto);
}
const persona5 ={
    Nombre: "Ines",
    edad: 32
}
console.log(devolver(persona5, "edad"));      
console.log(devolver(persona5, "ciudad"));

//Ejercicio 7
function mismaspropiedades(propiedades) {
    return Object.values(propiedades);
}
const persona6={
    Nombre: "Diego",
    Edad: 20,
    Ciudad: "Bogotá"
}
const resultado5= mismaspropiedades(persona6);
console.log("El resultado es",resultado5 );

//Ejercicio 8
function valores(propiedades, propiedades2) {
    const claves1 = Object.keys(propiedades);
    const claves2 = Object.keys(propiedades2);

    if (claves1.length !== claves2.length) {
        return false;
    }
    for (let clave of claves1) {
        if (propiedades[clave] !== propiedades2[clave]) {
            return false;
        }
    }
    return true;
}
const person1 = {
    nombre: "Ana",
    edad: 30
};

const person2 = {
    edad: 30,
    nombre: "Ana"
};

const person3 = {
    nombre: "Ana",
    edad: 31
};

console.log(valores(person1, person2)); 
console.log(valores(person1, person3));

//Ejercicio 9
function CopiadeObjeto(propiedad) {
    return { ...propiedad };
}
const persona7 = {
    nombre: "Lucía",
    edad: 27
};

const copia = CopiadeObjeto(persona);
console.log(copia);

//Ejercicio 10
function mezclarObjetos(propiedad1, propiedades2) {
    return { ...propiedad1, ...propiedades2 };
}
const propa = {
    nombre: "Laura",
    edad: 25
};

const propb = {
    edad: 30,
    ciudad: "Madrid"
};

const combinado = mezclarObjetos(propa, propb);
console.log(combinado);