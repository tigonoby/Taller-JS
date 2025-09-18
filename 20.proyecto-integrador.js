const productos = [
  { id: 1, nombre: "Arroz", precio: 2000 },
  { id: 2, nombre: "Carve", precio: 3500 },
  { id: 6, nombre: "Queso", precio: 12000 },
  { id: 7, nombre: "Tomate", precio: 3000 },
  { id: 8, nombre: "Lechuga", precio: 2500 },
  { id: 9, nombre: "Cebolla", precio: 1500 },
  { id: 10, nombre: "Carne", precio: 18000 },

];

let carrito = [];

const listaProductos = document.getElementById("productos");

productos.forEach((prod) => {
  const div = document.createElement("div");
  div.classList.add("producto");
  div.innerHTML = `
    ${prod.nombre} - $${prod.precio}
    <button onclick="agregarAlCarrito(${prod.id})">Agregar</button>
  `;
  listaProductos.appendChild(div);
});

function agregarAlCarrito(id) {
  const existeProductos = carrito.find((item) => item.id === id);
  if (!existeProductos) {
    const producto = productos.find((p) => p.id === id);
    carrito.push(producto);
    mostrarCarrito();
  } else {
    alert("Este producto ya está en el carrito ✅");
  }
}

function mostrarCarrito() {
  const listaCarrito = document.getElementById("listaCarrito");
  const totalPrecio = document.getElementById("total");
  listaCarrito.innerHTML = "";
  let total = 0;
  carrito.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item.nombre} - $${item.precio}`;
    listaCarrito.appendChild(li);
    total += item.precio;
  });
  totalPrecio.textContent = total;
}
