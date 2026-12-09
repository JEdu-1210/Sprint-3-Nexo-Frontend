import { interpretarEquipo, type Equipo } from "./respuestaEquipo";
import { privada } from "./privada";
import { API_NEXO } from "./config";
import { z } from "zod";
const API = API_NEXO.replace(/\/$/, "");
const id = z.number().int().positive();
const equipo = z
  .object({
    id,
    usuarioId: id,
    nombre: z.string(),
    integrantes: z.array(id),
    coste: z.number().nonnegative(),
    potencia: z.number().nonnegative(),
    roles: z.array(z.string()),
  })
  .passthrough();
const asignacion = z
  .object({ id, usuarioId: id, equipoId: id, misionId: id })
  .passthrough();
export type { Equipo };
export type Asignacion = z.infer<typeof asignacion>;
export type EntradaEquipo = { nombre: string; integrantes: number[] };
export type EntradaAsignacion = { equipoId: number; misionId: number };

async function peticion(
  token: string,
  ruta: string,
  metodo: string,
  datos?: unknown,
) {
  const headers: Record<string, string> = { Authorization: `Bearer ${token}` };
  const opciones: RequestInit = { method: metodo, headers, cache: "no-store" };
  if (datos !== undefined) {
    headers["Content-Type"] = "application/json";
    opciones.body = JSON.stringify(datos);
  }
  const respuesta = await privada(API + ruta, opciones, token);
  if (!respuesta.ok) {
    let mensaje = `Error HTTP ${respuesta.status}`;
    try {
      const info = await respuesta.json();
      const texto =
        info?.error?.mensaje ?? info?.mensaje ?? info?.message ?? info?.error;
      if (typeof texto === "string" && texto) mensaje = texto;
    } catch {
      /* Conserva el estado HTTP aunque el cuerpo no sea JSON. */
    }
    throw Object.assign(new Error(mensaje), { status: respuesta.status });
  }
  if (respuesta.status === 204 || metodo === "DELETE") return;
  return respuesta.json();
}

export async function listarEquipos(token: string): Promise<Equipo[]> {
  return equipo.array().parse(await peticion(token, `/equipos`, "GET"));
}

export async function obtenerEquipo(
  token: string,
  id: number,
): Promise<Equipo> {
  return equipo.parse(await peticion(token, `/equipos/${id}`, "GET"));
}

export async function crearEquipo(
  token: string,
  datos: EntradaEquipo,
): Promise<Equipo> {
  let valor: unknown;
  try {
    valor = await peticion(token, "/equipos", "POST", datos);
  } catch (error) {
    if (error instanceof SyntaxError) throw new Error("Respuesta inválida");
    if (error instanceof Error && "status" in error) {
      throw Object.assign(new Error(`HTTP ${error.status} · ${error.message}`), {
        status: error.status,
      });
    }
    if (error instanceof TypeError) {
      throw new Error("Error de red. Revisa tu conexión y consulta Mis equipos antes de reintentar.");
    }
    throw error;
  }
  const resultado = interpretarEquipo(valor);
  if (resultado.ok === false) throw new Error(resultado.error);
  return resultado.equipo;
}

export async function reemplazarEquipo(
  token: string,
  id: number,
  datos: EntradaEquipo,
): Promise<Equipo> {
  return equipo.parse(await peticion(token, `/equipos/${id}`, "PUT", datos));
}

export async function actualizarEquipo(
  token: string,
  id: number,
  cambios: Partial<EntradaEquipo>,
): Promise<Equipo> {
  return equipo.parse(
    await peticion(token, `/equipos/${id}`, "PATCH", cambios),
  );
}

export async function eliminarEquipo(token: string, id: number): Promise<void> {
  await peticion(token, `/equipos/${id}`, "DELETE");
}

export async function listarAsignaciones(token: string): Promise<Asignacion[]> {
  return asignacion
    .array()
    .parse(await peticion(token, `/asignaciones`, "GET"));
}

export async function obtenerAsignacion(
  token: string,
  id: number,
): Promise<Asignacion> {
  return asignacion.parse(await peticion(token, `/asignaciones/${id}`, "GET"));
}

export async function crearAsignacion(
  token: string,
  datos: EntradaAsignacion,
): Promise<Asignacion> {
  return asignacion.parse(
    await peticion(token, `/asignaciones`, "POST", datos),
  );
}

export async function reemplazarAsignacion(
  token: string,
  id: number,
  datos: EntradaAsignacion,
): Promise<Asignacion> {
  return asignacion.parse(
    await peticion(token, `/asignaciones/${id}`, "PUT", datos),
  );
}

export async function actualizarAsignacion(
  token: string,
  id: number,
  cambios: Partial<EntradaAsignacion>,
): Promise<Asignacion> {
  return asignacion.parse(
    await peticion(token, `/asignaciones/${id}`, "PATCH", cambios),
  );
}

export async function eliminarAsignacion(
  token: string,
  id: number,
): Promise<void> {
  await peticion(token, `/asignaciones/${id}`, "DELETE");
}
