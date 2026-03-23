export async function obtenerProductos(limit, skip) {
  const url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;

  const respuesta = await fetch(url);
  if (!respuesta.ok) throw new Error("Error en API");

  return await respuesta.json();
}