import { obtenerProductos } from "./api.js";
import { estado, calcularSkip, totalPaginas } from "./pagination.js";
import { renderizarProductos, renderizarPagina, bloquearBotones } from "./ui.js";

const loading = document.getElementById("loading");
const error = document.getElementById("error");

async function cargarDatos() {
    loading.style.display = "block";
    error.textContent = "";

    try {
        const data = await obtenerProductos(estado.limite, calcularSkip());
        estado.total = data.total;

        renderizarProductos(data.products);
        renderizarPagina();
        bloquearBotones();

    } catch (e) {
        error.textContent = "Error al cargar datos";
    } finally {
        loading.style.display = "none";
    }
}

document.getElementById("next").onclick = () => {
    if (estado.paginaActual < totalPaginas()) {
        estado.paginaActual++;
        cargarDatos();
    }
};

document.getElementById("prev").onclick = () => {
    if (estado.paginaActual > 1) {
        estado.paginaActual--;
        cargarDatos();
    }
};

document.getElementById("first").onclick = () => {
    estado.paginaActual = 1;
    cargarDatos();
};

document.getElementById("last").onclick = () => {
    estado.paginaActual = totalPaginas();
    cargarDatos();
};

document.getElementById("jumpBack").onclick = () => {
    estado.paginaActual = Math.max(1, estado.paginaActual - 5);
    cargarDatos();
};

document.getElementById("jumpForward").onclick = () => {
    estado.paginaActual = Math.min(totalPaginas(), estado.paginaActual + 5);
    cargarDatos();
};

document.getElementById("limit").onchange = (e) => {
    estado.limite = parseInt(e.target.value);
    estado.paginaActual = 1;
    cargarDatos();
};

cargarDatos();