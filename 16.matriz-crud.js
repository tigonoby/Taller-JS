

let tareas  = []


function crearTarea(titulo) {
    const nuevaTarea = {id: tareas.length+1, titulo: titulo, completada: false};
    tareas.push(nuevaTarea);
    return nuevaTarea;
}


function leerTareas() {
    return tareas;
}

function actualizarTarea(id, nuevoTitulo, nuevoEstado) {
    const tarea = tareas.find(t => t.id === id);
    if (tarea) {
        if (nuevoTitulo !== undefined) tarea.titulo = nuevoTitulo;
        if (nuevoEstado !== undefined) tarea.completada = nuevoEstado;
        return tarea;
    } 
return null;
}

function eliminarTarea(id) {
    const index = tareas.findIndex(t => t.id === id);
    if (index !== -1) {
        return tareas.splice(index, 1)[0];
    }
    return null;
}


console.log("Crear tareas:");
console.log(crearTarea("Estudiar JavaScript"));
console.log(crearTarea("Hacer ejercicio"));
console.log(crearTarea("Leer un libro"));


console.log("\nLeer todas las tareas:");
console.log(leerTareas());

console.log("\nActualizar tarea 2:");
console.log(actualizarTarea(2, "Hacer ejercicio en la mañana", true));

console.log("\nLeer todas las tareas:");
console.log(leerTareas());

console.log("\nEliminar tarea 1:");
console.log(eliminarTarea(1));

console.log("\nLeer todas las tareas:");
console.log(leerTareas());