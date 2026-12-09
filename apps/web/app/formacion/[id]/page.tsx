import { z } from "zod";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiltrosCatalogo } from "../../../components/FiltrosCatalogo";
import { PanelEquipo } from "../../../components/PanelEquipo";
import { Pendiente } from "../../../components/Pendiente";
import { GuardarEquipo } from "../../../components/GuardarEquipo";
import { cargarCatalogoServidor } from "../../../lib/catalogoServidor";
import { API_NEXO } from "../../../lib/config";
import { esquemaCatalogo } from "../../../../../packages/dominio/estado";

const esquemaFormacion = esquemaCatalogo.extend({
  misiones: z.array(
    z.object({
      id: z.number().int().positive(),
      nombre: z.string(),
      presupuesto: z.number(),
      objetivo: z.number(),
      rolesRequeridos: z.array(z.string()),
    }),
  ),
});

export default async function Formacion({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const misionId = Number(id);
  if (!/^\d+$/.test(id) || !Number.isSafeInteger(misionId) || misionId < 1)
    notFound();
  const { heroes, misiones } = esquemaFormacion.parse(
    await cargarCatalogoServidor(API_NEXO),
  );
  const mision = misiones.find((item) => item.id === misionId);
  if (!mision) notFound();
  return (
    <main className="pagina tema-formacion">
      <Link href="/">← Volver a la campaña</Link>
      <p className="kicker">Cuartel de operaciones</p>
      <h1>Formación · {mision.nombre}</h1>
      <Pendiente pasos={[22, 12]} titulo="Briefing de la misión">
        Consulta la misión con consultarMision(misionId) por GraphQL (paso 22) y
        muestra nombre, lugar, presupuesto, objetivo y roles en un diálogo
        accesible: foco atrapado, Escape para cerrar y foco de vuelta al botón
        que lo abrió.
      </Pendiente>
      <div className="dos-columnas">
        <FiltrosCatalogo heroes={heroes} />
        <div>
          <PanelEquipo heroes={heroes} mision={mision} />
          <GuardarEquipo heroes={heroes} mision={mision} />
        </div>
      </div>
    </main>
  );
}
