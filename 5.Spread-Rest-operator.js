const persona = { nombre: "Santiago", edad: 15, ciudad: "Medellín" };
const personaActualizada = { ...persona, edad: "23", correo: "santiagomez924@gmail.com" };
console.log(personaActualizada); 

function promedio(...numeros_infinitos) {
  const suma = numeros_infinitos.reduce((acc, n) => acc + n, 0);
  return numeros_infinitos.length ? suma / numeros_infinitos.length : 0;
}

console.log("Resultado: ", promedio(10, 20, 30, 40, 50));