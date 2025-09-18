const compras = ["pan", "tomate", "lechuga", "carne"];

const root = document.getElementById("root");

const lista = document.createElement("ul");

compras.forEach((compra) => {
  const item = document.createElement("li");
  item.textContent = compra;

  const boton = document.createElement("button");
  boton.textContent = "Eliminar";
  boton.addEventListener("click", () => {
    lista.removeChild(item);
    alert("eliminado con éxito");
  });
  item.appendChild(boton);
  lista.appendChild(item);
});

root.appendChild(lista);
