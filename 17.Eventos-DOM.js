const compras = ["pan", "tomate", "lechuga", "carne"];

const root = document.getElementById("root");

const lista = document.createElement("ul");

compras.forEach(compra => {
  const item = document.createElement("li");
  item.textContent = compra;
  lista.appendChild(item);
});

root.appendChild(lista);
