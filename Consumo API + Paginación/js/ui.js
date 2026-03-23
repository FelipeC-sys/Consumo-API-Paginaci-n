import { estado, totalPaginas } from "./pagination.js";

export function renderizarProductos(productos) {
  const contenedor = document.getElementById("contenedor");
  contenedor.innerHTML = "";

  productos.forEach(p => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <img src="${p.thumbnail}" width="100%">
      <h3>${p.title}</h3>
      <p>$${p.price}</p>
    `;

    contenedor.appendChild(div);
  });
}

export function renderizarPagina() {
  const texto = document.getElementById("pagina");
  texto.textContent = `Página ${estado.paginaActual} de ${totalPaginas()}`;
}

export function bloquearBotones() {
  const total = totalPaginas();

  document.getElementById("prev").disabled = estado.paginaActual === 1;
  document.getElementById("first").disabled = estado.paginaActual === 1;

  document.getElementById("next").disabled = estado.paginaActual === total;
  document.getElementById("last").disabled = estado.paginaActual === total;
}