const inputTarea = document.querySelector("#tarea");
const btnAgregar = document.querySelector("#agregar");
const mensajeError = document.querySelector("#error_mensaje");
const listaTareas = document.querySelector("#lista-tareas");
const resumenTexto = document.querySelector("#resumen");
const barraRelleno = document.querySelector("#progreso_relleno");
const porcentajeTexto = document.querySelector("#porcentaje");

function actualizarResumen() {
    const todasLasTareas = listaTareas.querySelectorAll(".item-tarea");
    const tareasCompletadas = listaTareas.querySelectorAll(".item-tarea.completada");

    const total = todasLasTareas.length;
    const completadas = tareasCompletadas.length;
    const pendientes = total - completadas;

    const porcentaje = total === 0 ? 0 : Math.round((completadas / total) * 100);

    resumenTexto.textContent = `Total: ${total} | Completadas: ${completadas} | Pendientes: ${pendientes}`;
    porcentajeTexto.textContent = `${porcentaje}% completado`;
    barraRelleno.style.width = `${porcentaje}%`;
}

actualizarResumen();

btnAgregar.addEventListener("click", () => {
    const textoTarea = inputTarea.value.trim();

    if (textoTarea === "") {
        mensajeError.textContent = "Debes escribir una tarea válida (no puede estar vacía).";
        return;
    }

    mensajeError.textContent = "";

    const item = document.createElement("li");
    item.classList.add("item-tarea");

    const texto = document.createElement("span");
    texto.classList.add("texto-tarea");
    texto.textContent = textoTarea;

    const acciones = document.createElement("div");
    acciones.classList.add("acciones-tarea");

    const btnCompletar = document.createElement("button");
    btnCompletar.type = "button";
    btnCompletar.classList.add("btn-completar");
    btnCompletar.textContent = "Completar";

    const btnEliminar = document.createElement("button");
    btnEliminar.type = "button";
    btnEliminar.classList.add("btn-eliminar");
    btnEliminar.textContent = "Eliminar";

    acciones.append(btnCompletar, btnEliminar);
    item.append(texto, acciones);
    listaTareas.append(item);

    inputTarea.value = "";
    actualizarResumen();
});

listaTareas.addEventListener("click", (e) => {
    const item = e.target.closest(".item-tarea");
    if (!item) return;

    if (e.target.classList.contains("btn-completar")) {
        item.classList.add("completada");
        e.target.disabled = true;
        actualizarResumen();
        return;
    }

    if (e.target.classList.contains("btn-eliminar")) {
        item.remove();
        actualizarResumen();
    }
});