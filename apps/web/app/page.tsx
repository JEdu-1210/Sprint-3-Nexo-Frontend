import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { z } from "zod";
import { cargarCatalogoServidor } from "../lib/catalogoServidor";
import { API_NEXO } from "../lib/config";
import estilos from "./Campana.module.css";

const esquema = z.object({
  misiones: z.array(
    z.object({
      id: z.number().int().positive(),
      nombre: z.string(),
      presupuesto: z.number(),
      objetivo: z.number(),
      rolesRequeridos: z.array(z.string()),
      descripcion: z.string().optional(),
    }),
  ),
});

async function Misiones() {
  const { misiones } = esquema.parse(await cargarCatalogoServidor(API_NEXO));
  const primera = misiones[0];
  if (!primera) return <p role="status">No hay misiones disponibles.</p>;
  return (
    <>
      <Link
        className={`boton-primario ${estilos.boton}`}
        href={`/formacion/${primera.id}`}
      >
        Iniciar primera misión →
      </Link>
      <section aria-labelledby="misiones">
        <h2 id="misiones">Misiones disponibles</h2>
        <div className={estilos.lista}>
          {misiones.map((mision) => (
            <article className={estilos.tarjeta} key={mision.id}>
              <h3>{mision.nombre}</h3>
              {mision.descripcion && <p>{mision.descripcion}</p>}
              <dl>
                <div>
                  <dt>Presupuesto</dt>
                  <dd>{mision.presupuesto} créditos</dd>
                </div>
                <div>
                  <dt>Potencia objetivo</dt>
                  <dd>{mision.objetivo}</dd>
                </div>
              </dl>
              <p>
                Roles requeridos:{" "}
                {mision.rolesRequeridos.join(", ") || "Ninguno"}
              </p>
              <Link
                href={`/formacion/${mision.id}`}
                aria-label={`Formar equipo para ${mision.nombre}`}
              >
                Formar equipo →
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

export default function Campana() {
  return (
    <main className={`pagina ${estilos.campana}`}>
      <header className={estilos.portada}>
        <Image
          src="/ciudad-misiones.png"
          alt=""
          fill
          preload
          sizes="(max-width: 1152px) 100vw, 1152px"
          style={{ objectFit: "cover" }}
        />
        <div>
          <p>Ciudad Nexo / Sector 07</p>
          <h1>Forma tu escuadrón. Protege la ciudad.</h1>
          <p>
            Elige una misión y reúne de dos a cuatro héroes. Cubre los roles y
            alcanza la potencia objetivo sin superar el presupuesto.
          </p>
        </div>
      </header>
      <Suspense fallback={<p role="status">Cargando misiones…</p>}>
        <Misiones />
      </Suspense>
    </main>
  );
}