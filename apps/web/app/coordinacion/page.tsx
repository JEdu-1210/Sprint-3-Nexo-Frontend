import { z } from "zod";
import { cargarCatalogoServidor } from "../../lib/catalogoServidor";
import { API_NEXO } from "../../lib/config";
import { FormularioMision } from "./FormularioMision";
import estilos from "./Coordinacion.module.css";

const esquema = z.object({
  lugares: z.array(z.object({ id: z.number().int().positive(), nombre: z.string() })),
  heroes: z.array(z.object({ rol: z.string() })),
});

export default async function Coordinacion() {
  const { lugares, heroes } = esquema.parse(await cargarCatalogoServidor(API_NEXO));
  const roles = [...new Set(heroes.map((heroe) => heroe.rol))];

  return (
    <main className={estilos.pagina}>
      <p className="kicker">Vista de coordinación</p>
      <h1>Publicar misión</h1>
      <FormularioMision lugares={lugares} roles={roles} />
    </main>
  );
}