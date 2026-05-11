const saludo = "¡Hola mundo!"; //1 y 2
console.log(saludo); //1

//const nomUsu = prompt("¿cuál es tu nombre?"); //3
//console.log("Hola " + nomUsu);

//const oper = ((3 + 2) / (2 * 5)) ** 2; //4
//console.log("El resultado es : " + oper);

//let horasTrabajadas = prompt("¿Cuántas horas has trabajado?"); //5
//const costeHora = 12;
//console.log(
//  "Tu sueldo semanal corresponde a: " + horasTrabajadas * costeHora + " €");

//let peso = prompt("¿Cuánto pesas? Dame tu valor en kg :"); // 6
//let estatura = prompt("¿Cuánto mides? Dame tu valor en metros :");
//let imc = peso / estatura ** 2;
//console.log("Tu IMC es : " + imc);

//let n = prompt("Escribe un número: "); //7
//console.log(n);
//let m = prompt("Escribe otro número: ");
//console.log(m);
//let resultado = n / m;
//let resto = n % m;
//console.log(
//  "El resultado de la operación entre " +
//    n +
//    " y " +
//    m +
//   " es: " +
//    resultado +
//    " y el resto es: " +
//    resto,
//);

//let cantidad = prompt("¿Qué cantidad quieres invertir?"); //8
//let años = prompt("¿Durante cuantos años?");
//const interesA = 1.2;
//console.log("El capital obtenido es: " + cantidad * interesA * años);

//const pesoPayaso = 0.112; //9
//const pesoMuñeca = 0.075;
//let cantidadMuñecas = Number(prompt("¿Cúantas muñecas quieres comprar?"));
//let cantidadPayasos = Number(prompt("¿Cúantos payasos quieres comprar?"));
//let pesoTotalMuñeca = pesoMuñeca * cantidadMuñecas;
//let pesoTotalPayaso = pesoPayaso * cantidadPayasos;
//let pesoTotalVenta = pesoTotalMuñeca + pesoTotalPayaso;
//console.log(`El peso total por esta venta es: ${pesoTotalVenta} Kgs`);

let barraPan = 3.49; //10
let descuentoDiaAnterior = 0.6;
let barrasVendidas = Number(
  prompt("¿Cuántas barras se han vendido del día anterior?"),
);
let costeBarrasVend = barrasVendidas * barraPan;
let consteBarrasDesc = barrasVendidas * (descuentoDiaAnterior * barraPan);
console.log(
  `El coste de las barras vendidas seria de ${costeBarrasVend}€ pero con el descuento se queda en ${consteBarrasDesc.toFixed(2)}€ `,
);
