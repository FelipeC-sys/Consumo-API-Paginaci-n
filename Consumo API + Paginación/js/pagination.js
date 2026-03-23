export const estado = {
  paginaActual: 1,
  limite: 10,
  total: 0
};

export function calcularSkip() {
  return (estado.paginaActual - 1) * estado.limite;
}

export function totalPaginas() {
  return Math.ceil(estado.total / estado.limite);
}