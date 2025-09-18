var nombre = "Juan";
let edad = 30;
const personas = ["Ana", "Luis", "Carlos"];

function mostrarNombre() {
  if (true) {
    var nombre = "Pedro";
  }
  console.log(
    "Variable global que puede ser modificada tanto sus propiedades o valor en memoria no respeta si hay un nuevo valor en un bloque imprime ese valor también por fuera: ",
    nombre
  );
}

function mostrarEdad() {
  if (true) {
    let edad = 31;
    console.log("edad dentro del bloque", edad);
  }

  console.log("edad dentro fuera bloque (no reconoce)", edad);
}

function mostrarPersonas() {
  personas.push("Sergio");
  console.log("Modifica sus propiedades: ", personas);
}
mostrarNombre();
mostrarEdad();
mostrarPersonas();
