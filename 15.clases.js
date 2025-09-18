class Tarea {
  constructor(titulo) {
    this.titulo = titulo;
    this.estado = "pendiente";
  }

  toggleEstado() {
    this.estado = this.estado === "Pendiente" ? "Completada" : "Pendiente";
  }
}

const tarea_1 = new Tarea("Terminar el taller de JavaScript");
console.log(tarea_1.titulo, "-", tarea_1.estado);

tarea_1.toggleEstado();
console.log(tarea_1.titulo, "-", tarea_1.estado);
