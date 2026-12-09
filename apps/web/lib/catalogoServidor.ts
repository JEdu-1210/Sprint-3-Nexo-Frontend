export async function cargarCatalogoServidor(api: string): Promise<unknown> {
  const base = api.replace(/\/$/, "");
  const respuesta = await fetch(`${base}/catalogo`, {
    method: "GET",
    cache: "no-store",
  });
  if (!respuesta.ok) {
    throw Object.assign(new Error(`Error HTTP ${respuesta.status}`), {
      status: respuesta.status,
    });
  }
  return respuesta.json();
}