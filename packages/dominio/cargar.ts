export async function cargarJSON<T>(
  url: string,
  signal?: AbortSignal,
): Promise<T> {
  const respuesta = await fetch(url, { signal });

  if (!respuesta.ok) {
    throw new Error(`Error HTTP ${respuesta.status}`);
  }

  return respuesta.json();
}
