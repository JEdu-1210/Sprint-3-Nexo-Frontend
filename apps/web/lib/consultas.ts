import { API_NEXO } from "./config";
import { privada } from "./privada";
const URL_API = API_NEXO.replace(/\/$/, "") + "/graphql";
type Mision = {
  nombre: string;
  lugar: { nombre: string };
  heroes: { id: number; nombre: string; rol: string }[];
};
type AsignarInput = { equipoId: number; misionId: number };

async function enviar<T>(
  query: string,
  variables: object,
  token?: string,
): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (token) headers.Authorization = "Bearer " + token;

  const opciones: RequestInit = {
    method: "POST",
    headers,
    body: JSON.stringify({ query, variables }),
  };
  const res = token
    ? await privada(URL_API, opciones, token)
    : await fetch(URL_API, opciones);
  const json = await res.json().catch(() => null);
  const mensaje = json?.errors?.[0]?.message ?? json?.error?.mensaje;
  if (!res.ok) {
    throw Object.assign(new Error(mensaje || "Error HTTP " + res.status), {
      status: res.status,
    });
  }
  if (json?.errors?.length) throw new Error(mensaje || "Error GraphQL");
  if (!json?.data) throw new Error("Respuesta inválida");
  return json.data;
}

export async function consultarMision(id: number) {
  const data = await enviar<{ mision: Mision | null }>(
    `query Mision($id: Int!) {
      mision(id: $id) {
        nombre
        lugar { nombre }
        heroes { id nombre rol }
      }
    }`,
    { id },
  );
  return data.mision;
}

export async function asignarEquipo(token: string, input: AsignarInput) {
  const data = await enviar<{ asignarEquipo: AsignarInput & { id: number } }>(
    `mutation AsignarEquipo($input: AsignarInput!) {
      asignarEquipo(input: $input) {
        id equipoId misionId
      }
    }`,
    { input },
    token,
  );
  if (!data.asignarEquipo) throw new Error("Asignación inválida");
  return data.asignarEquipo;
}