import { Suspense } from "react";
import { esquemaCatalogo } from "../../../../packages/dominio/estado";
import { FiltrosCatalogo } from "../../components/FiltrosCatalogo";
import { cargarCatalogoServidor } from "../../lib/catalogoServidor";
import { API_NEXO } from "../../lib/config";
import Loading from "./loading";

async function ListaHeroes() {
  const datos = await cargarCatalogoServidor(API_NEXO);
  const { heroes } = esquemaCatalogo.parse(datos);
  return <FiltrosCatalogo heroes={heroes} />;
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