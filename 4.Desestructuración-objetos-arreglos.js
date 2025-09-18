const curso = {
  titulo: "JavaScript",
  duracion: 40,
  temas: ["Funciones", "Objetos", "Asincronía"]
};


const {titulo,duracion,temas} = curso;

console.log(titulo);
console.log(duracion);
console.log(temas);


const [tema1,tema2,tema3] = temas;

console.log(tema1);
console.log(tema2);
console.log(tema3);