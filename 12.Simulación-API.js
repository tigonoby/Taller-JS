const posts = [
  { id: 1, titulo: "Primer posts", contenido: "Contenido del primer posts" },
  { id: 2, titulo: "Segundo posts", contenido: "Contenido del segundo posts" },
];

function obtenerposts() {
  return new Promise((resolve, reject) => {
    if (posts.length > 0) {
      setTimeout(() => {
        resolve(posts);
      }, 1000);
    } else {
      reject(new Error("No hay posts disponibles"));
    }
  });
}

function obtenerpostsPorId(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const posEncontrado = posts.find((p) => p.id === id);

      if (posEncontrado) {
        resolve(posEncontrado);
      } else {
        reject(new Error(`posts con id ${id} no encontrado`));
      }
    }, 1000);
  });
}


function agregarposts(nuevoposts) {
return new Promise((resolve) => {
    setTimeout(() => {
    nuevoposts.id = posts.length + 1;
    posts.push(nuevoposts);
    resolve(nuevoposts);
    }, 1000);

}
)}

obtenerposts().then((data => console.log("Todos los productos",data)));

obtenerpostsPorId(2).then(data => console.log("Producto por ID",data)).catch((error) => console.error(error.message));

agregarposts({ titulo: "Tercer posts", contenido: "Contenido del tercer posts" }).then(nuevoposts => console.log("Nuevo posts agregado:", nuevoposts));