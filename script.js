console.log("Hola desde el archivo JS");

//Variables
let nombre = "Ana";
let edad = 20;
var ciudad = "Bogota";

//Tipos de datos 
let texto = "Hola"; //String
let número = 10; //number
let activo = true; //boolean
let nada = null; //null
let indefinido; //undefined

console.log( typeof(texto) ); //Con esto se que tipo es la variable

//Arreglos - Arrays - Vectores
let frutas = ["manzana", "pera", "uva"];
console.log(frutas);

for (let i = 0; i < 5; i++) {
	console.log("iteración: " + i);

}

for (let i = 0; i < 3; i++) {
	console.log(frutas[i]);
}

for (let fruta of frutas) {
	console.log(fruta);
}

//Objetos - Objects
let persona = {
	nombre: "Karla",
	edad: 15,
	estudiante: true

}
console.log(persona);

//Operadores Básicos
let a = 5;
let b = 3;

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a % b);

//Condicionales 
edad = 18;

if ( edad >= 18 ) {
	console.log("Eres mayor de edad");
} else {
	console.log("Eres menor de edad");
}

//Funciones
function saludar(nombre) {
	console.log ("Hola " + nombre);
}

nombre = "Karla"
saludar(nombre);

//Manipulacion del DOM
//Seleccionar elementos 
let titulo = document.getElementById("titulo");
console.log(titulo.textContent);

let parrafos = document.getElementsByTagName("p");
console.log(parrafos[0].textContent);
console.log(parrafos[1].textContent);

console.log("Parrafos con Ciclo For");
for (let i = 0; i < 3; i++) {
	console.log(parrafos[i].textContent);
}

console.log("Parrafos con Ciclo For Of");
for (let parrafo of parrafos) {
	console.log(parrafo.textContent);
}


//Modificar contenido
titulo.textContent = "Nuevo título";
titulo.style.color = "red";

let boton = document.getElementById("miBoton");

boton.addEventListener("click", () => {
	alert("¡Botón presionado!");
});

let btnSaludar = document.getElementById("btnSaludar");
let inputNombre = document.getElementById("nombre");
let h2Saludar = document.getElementById("saludar")


btnSaludar.addEventListener("click", () => {
	nombre = inputNombre.value;
	h2Saludar.textContent = "Hola " + nombre + "!";
	h2Saludar.style.color = "blue";
});