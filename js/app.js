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