let numero

function recibirNumero(numero) {
return numero < 0 ? "negativo" : numero === 0 ? "cero" : numero > 0 ? "positivo" : "no es un numero";

 }
 console.log(recibirNumero(0));
