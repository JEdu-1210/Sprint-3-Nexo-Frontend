export type Equipo = {
  id: number;
  usuarioId: number;
  nombre: string;
  integrantes: number[];
  coste: number;
  potencia: number;
  roles: string[];
};

function positivo(n: unknown): n is number {
  return typeof n === "number" &&
    Number.isInteger(n) &&
    n > 0;
}

function cantidad(n: unknown): n is number {
  return typeof n === "number" &&
    Number.isFinite(n) &&
    n >= 0;
}

export function esEquipo(v: unknown): v is Equipo {
  return (
    typeof v === "object" &&
    v !== null &&
    !Array.isArray(v) &&

    "id" in v &&
    positivo(v.id) &&

    "usuarioId" in v &&
    positivo(v.usuarioId) &&

    "nombre" in v &&
    typeof v.nombre === "string" &&

    "integrantes" in v &&
    Array.isArray(v.integrantes) &&
    v.integrantes.every(positivo) &&

    "coste" in v &&
    cantidad(v.coste) &&

    "potencia" in v &&
    cantidad(v.potencia) &&

    "roles" in v &&
    Array.isArray(v.roles) &&
    v.roles.every((rol) => typeof rol === "string")
  );
}

export function interpretarEquipo(valor: unknown):
  | { ok: true; equipo: Equipo }
  | { ok: false; error: "Respuesta inválida" } {
  if (esEquipo(valor)) {
    return { ok: true, equipo: valor };
  }

  return { ok: false, error: "Respuesta inválida" };
}