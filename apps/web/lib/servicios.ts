import { privada } from "./privada";
import { API_NEXO } from "./config";

const API = API_NEXO.replace(/\/$/, "");

async function procesarRespuesta(respuesta: Response): Promise<unknown> {
  if (!respuesta.ok) {
    const datos = await respuesta.json().catch(() => null);
    const mensaje =
      datos?.error?.mensaje ??
      datos?.mensaje ??
      datos?.message ??
      `Error HTTP ${respuesta.status}`;
    throw Object.assign(new Error(mensaje), { status: respuesta.status });
  }
  return respuesta.json();
}

export async function obtenerHeroes(pagina: number) {
  return procesarRespuesta(
    await fetch(`${API}/heroes?pagina=${pagina}`, {
      method: "GET",
      cache: "no-store",
    }),
  );
}

export async function obtenerHeroe(id: number) {
  return procesarRespuesta(
    await fetch(`${API}/heroes/${id}`, { method: "GET", cache: "no-store" }),
  );
}

export async function crearEquipo(token: string, datos: unknown) {
  return procesarRespuesta(
    await privada(
      `${API}/equipos`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(datos),
      },
      token,
    ),
  );
}