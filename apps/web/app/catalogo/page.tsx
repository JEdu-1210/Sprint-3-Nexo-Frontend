import { API_NEXO } from "../../lib/config";
import { Suspense } from "react";
import { z } from "zod";
import { esquemaCatalogo } from "../../../../packages/dominio/estado";
import type { Heroe } from "../../../../packages/dominio/tipos";
import { FiltrosCatalogo } from "../../components/FiltrosCatalogo";
import { obtenerHeroes } from "../../lib/servicios";
import Loading from "./loading";

const esquemaPagina = z.object({
  count: z.number().int().nonnegative(),
  next: z.string().nullable(),
  previous: z.string().nullable(),
  results: esquemaCatalogo.shape.heroes,
});

async function ListaHeroes() {
  // El servidor solo admite pagina. Reunimos todas para filtrar el catálogo completo.
  const heroes: Heroe[] = [];
  const visitadas = new Set<number>();
  let pagina = 1;
  while (true) {
    if (visitadas.has(pagina)) throw new Error("Paginación repetida");
    visitadas.add(pagina);
    const datos = esquemaPagina.parse(await obtenerHeroes(pagina));
    heroes.push(...datos.results);
    if (datos.next === null) {
      if (heroes.length !== datos.count) throw new Error("Catálogo incompleto");
      break;
    }
    pagina = Number(new URL(datos.next, API_NEXO).searchParams.get("pagina"));
    if (
      !Number.isSafeInteger(pagina) ||
      pagina < 1 ||
      heroes.length >= datos.count
    )
      throw new Error("Página siguiente inválida");
  }
  return <FiltrosCatalogo heroes={heroes} porPagina={6} />;
}

export default function Catalogo() {
  return (
    <main className="pagina">
      <p className="kicker">Arsenal de héroes</p>
      <h1>Catálogo</h1>
      <Suspense fallback={<Loading />}>
        <ListaHeroes />
      </Suspense>
    </main>
  );
}