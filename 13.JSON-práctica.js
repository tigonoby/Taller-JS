const Usuario = {
  nombre: "Ana",
  edad: 25,
  correo: "ana@email.com"
};

const usuarioJSON = JSON.stringify(Usuario);

localStorage.setItem("Usuario", usuarioJSON);

const usuarioRecuperadoJSON = localStorage.getItem("usuario");

const usuarioRecuperado = JSON.parse(usuarioRecuperadoJSON);

console.log(usuarioRecuperado);