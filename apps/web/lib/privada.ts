// Cada petición conserva el identificador de la sesión que la inició.
type Observador = (token: string) => void;
const observadores = new Set<Observador>();
export function observar401(fn: Observador) {
  observadores.add(fn);
  return () => {
    observadores.delete(fn);
  };
}
export async function privada(
  url: string,
  opciones: RequestInit,
  token: string,
) {
  const respuesta = await fetch(url, opciones);
  if (respuesta.status === 401) observadores.forEach((fn) => fn(token));
  return respuesta;
}