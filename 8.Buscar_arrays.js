const IUSH = [
  {
    id: 1,
    nombre: "IUSH",
    ciudad: "Cali"
  },
  {
    id: 2,
    nombre: "IUSH",
    ciudad: "Cali"
  }
];


let buscarPorId= IUSH.find(IUSH => IUSH.id === 2) || {};

console.log("resultado", buscarPorId);