# Taller-JS

Taller resuelto de **JavaScript moderno (ES6+)**: 20 ejercicios numerados que van desde variables y alcance (`scope`) hasta asincronía, módulos, clases y manipulación del DOM, y cierran con un mini proyecto integrador (carrito de compras).

Desarrollado por Santiago Gómez Cano.

## Temas

| # | Archivo | Tema | Dónde se ejecuta |
|---|---|---|---|
| 1 | `1.Tipos-variables-scope.js` | `var`, `let` y `const`, alcance de bloque y mutación de arreglos `const` | Node |
| 2 | `2.Template-strings.js` | Plantillas de texto (template strings) | Node |
| 3 | `3.operador-ternario-anidado.js` | Operador ternario anidado (negativo, cero, positivo) | Node |
| 4 | `4.Desestructuración-objetos-arreglos.js` | Desestructuración de objetos y arreglos | Node |
| 5 | `5.Spread-Rest-operator.js` | Operadores spread y rest (copia de objetos y función `promedio`) | Node |
| 6 | `6.Array-methods-encadenados.js` | Métodos de arreglos encadenados: `filter` + `map` | Node |
| 7 | `7.Ordenamiento-avanzado.js` | Ordenar objetos por precio con `sort` sin mutar el original | Node |
| 8 | `8.Buscar_arrays.js` | Búsqueda en arreglos con `find` | Node |
| 9 | `9.callbacks.js` | Funciones callback (sumar, restar, multiplicar) | Node |
| 10 | `10.promesas.js` | Creación de promesas con `resolve` y `reject` | Node |
| 11 | `11.Async-Await.js` | `async/await` con manejo de errores `try/catch` | Node |
| 12 | `12.Simulación-API.js` | Simulación de una API con promesas y `setTimeout` (listar, buscar por id y agregar) | Node |
| 13 | `13.JSON-práctica.js` | `JSON.stringify`, `JSON.parse` y `localStorage` | Navegador |
| 14 | `14.modulo.js` | Introducción a módulos: apunta a `math.js` y `app.js` | Navegador |
| 15 | `15.clases.js` | Clases: constructor y método `toggleEstado` | Node |
| 16 | `16.matriz-crud.js` | CRUD en memoria sobre un arreglo de tareas | Node |
| 17 | `17.Eventos-DOM.js` | Crear una lista en el DOM con `createElement` | Navegador |
| 18 | `18.Eventos-DOM.js` | Botón "Eliminar" por elemento con `addEventListener` | Navegador |
| 19 | `19.Event-delegation.js` | Delegación de eventos sobre la lista | Navegador |
| 20 | `20.proyecto-integrador.js` | Proyecto integrador: carrito de compras | Navegador |

Archivos de apoyo:

- `math.js`: módulo ES con las funciones `sumar` y `restar`.
- `app.js`: importa `math.js` y muestra los resultados (ejercicio de módulos).
- `index.html` + `styles.css`: página "Mis Tareas" que carga `19.Event-delegation.js`.
- `Proyecto.html` + `proyecto.css`: página del carrito que carga `20.proyecto-integrador.js`.

## Proyecto integrador: carrito de compras

`20.proyecto-integrador.js` (junto con `Proyecto.html` y `proyecto.css`) es un mini carrito:

- Muestra un catálogo de productos con nombre y precio, generado desde un arreglo.
- Cada producto tiene un botón "Agregar" que lo añade al carrito.
- Evita duplicados: si el producto ya está en el carrito, muestra una alerta.
- Recalcula y muestra el total en cada cambio.

> Nota: en este repositorio el proyecto integrador es un archivo (`20.proyecto-integrador.js`), no una carpeta.

## Cómo ejecutarlo

Requisitos: [Node.js](https://nodejs.org/) (para los ejercicios de consola) y un navegador (para los de DOM).

**Ejercicios de consola (Node):**

```bash
git clone https://github.com/tigonoby/Taller-JS.git
cd Taller-JS
node 6.Array-methods-encadenados.js   # cualquiera de los marcados como "Node"
npm start                             # ejecuta app.js (ejercicio de módulos)
```

El `package.json` declara `"type": "module"`, necesario para que `app.js` y `math.js` usen `import`/`export`.

**Ejercicios de navegador:**

- `index.html`: abre el archivo en el navegador para ver la lista con el ejercicio 19.
- `Proyecto.html`: abre el archivo en el navegador para usar el carrito.
- Los ejercicios 17 y 18 requieren un elemento `#root`; para probarlos, cambia el `<script src>` de `index.html` por el archivo deseado.
- Los ejercicios 13 y 14 usan `localStorage` y `alert`, por lo que corren en el navegador.

## Observaciones del taller

Como material de estudio, algunos ejercicios conservan detalles que conviene tener presentes:

- `2.Template-strings.js` define la constante `Usuario` pero la plantilla usa `persona`, por lo que lanza `ReferenceError` al ejecutarse.
- `13.JSON-práctica.js` guarda con la clave `"Usuario"` y lee con `"usuario"` (las claves distinguen mayúsculas), así que recupera `null`.
- `15.clases.js` inicializa el estado como `"pendiente"` y compara con `"Pendiente"`; basta con unificar la capitalización.
- `10.promesas.js` imprime la promesa sin esperar su resolución (para obtener el valor se usa `.then` o `await`, como en el ejercicio 11).

## Tecnologías

JavaScript (ES6+), HTML5 y CSS3. Sin dependencias externas.
