var productos = [
  { nombre: "Mouse", precio: 25 },
  { nombre: "Teclado", precio: 60 },
  { nombre: "Monitor", precio: 200 },
];

function ordenarMenorMayor(productos) {
  return productos.slice().sort((a, b) => a.precio - b.precio);
}

console.log(ordenarMenorMayor(productos));
