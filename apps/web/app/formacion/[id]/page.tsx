import { z } from "zod";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiltrosCatalogo } from "../../../components/FiltrosCatalogo";
import { PanelEquipo } from "../../../components/PanelEquipo";
import { DetalleMision } from "../../../components/DetalleMision";
import { GuardarEquipo } from "../../../components/GuardarEquipo";
import { cargarCatalogoServidor } from "../../../lib/catalogoServidor";
import { API_NEXO } from "../../../lib/config";
import { esquemaCatalogo } from "../../../../../packages/dominio/estado";
import { CuartelOperaciones } from "./CuartelOperaciones";
import estilos from "./Formacion.module.css";

const esquemaFormacion = esquemaCatalogo.extend({
  misiones: z.array(
    z.object({
      id: z.number().int().positive(),
      nombre: z.string(),
      presupuesto: z.number(),
      objetivo: z.number(),
      descripcion: z.string().optional(),
      riesgo: z.string().optional(),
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
    <main className={`tema-formacion ${estilos.formacion}`}>
      <header className={estilos.encabezado}>
        <div>
          <Link className={estilos.regreso} href="/">← Volver a la campaña</Link>
          <p className="kicker">Preparación del escuadrón</p>
          <h1>{mision.nombre}</h1>
          <p>{mision.descripcion ?? "Recluta tus unidades y prepara la operación."}</p>
        </div>
        <div className={estilos.detalle}>
          <DetalleMision key={mision.id} mision={mision} />
        </div>
      </header>

      <CuartelOperaciones heroes={heroes} riesgo={mision.riesgo} />

      <div className={estilos.distribucion}>
        <section className={estilos.arsenal} id="arsenal" aria-labelledby="titulo-arsenal">
          <p className="kicker">02 / El escuadrón</p>
          <h2 id="titulo-arsenal">Arsenal de héroes</h2>
          <FiltrosCatalogo heroes={heroes} />
        </section>
        <div className={estilos.planificador}>
          <header className={estilos.resumen}>
            <p className="kicker">Planificador de misión</p>
            <h2>{mision.nombre}</h2>
            {mision.descripcion && <p>{mision.descripcion}</p>}
          </header>
          <PanelEquipo heroes={heroes} mision={mision} />
          <GuardarEquipo heroes={heroes} mision={mision} />
        </div>
      </div>
    </main>
  );
}