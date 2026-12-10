async function consultarStatus(url: string): Promise<number | null> {
  try {
    const respuesta = await fetch(url);
    return respuesta.status;
  } catch {
    return null;
  }
}

export async function comprobarPublicacion(frontend: string, api: string) {
  const [estadoFrontend, estadoApi] = await Promise.all([
    consultarStatus(`${frontend.replace(/\/+$/, "")}/catalogo`),
    consultarStatus(`${api.replace(/\/+$/, "")}/salud`),
  ]);

  return {
    lista: estadoFrontend === 200 && estadoApi === 200,
    frontend: estadoFrontend,
    api: estadoApi,
  };
}
