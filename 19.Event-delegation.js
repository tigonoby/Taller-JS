const compras = ["pan", "tomate", "lechuga", "carne"];

const root = document.getElementById("root");
const lista = document.createElement("ul");

compras.forEach((compra) => {
  const item = document.createElement("li");
  item.textContent = compra + " ";

  const boton = document.createElement("button");
  boton.textContent = "Eliminar";

  item.appendChild(boton);
  lista.appendChild(item);
});

lista.addEventListener("click", (event) => {
  if (event.target.tagName === "BUTTON") {
    const item = event.target.parentElement;
    lista.removeChild(item);
    alert("Eliminado con éxito");
  }
});

root.appendChild(lista);
