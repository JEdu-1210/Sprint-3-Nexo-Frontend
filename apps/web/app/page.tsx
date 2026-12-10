import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { z } from "zod";
import { cargarCatalogoServidor } from "../lib/catalogoServidor";
import { API_NEXO } from "../lib/config";
import estilos from "./Campana.module.css";
import { BriefingMision } from "./BriefingMision";

const esquema = z.object({
  misiones: z.array(
    z.object({
      id: z.number().int().positive(),
      nombre: z.string(),
      presupuesto: z.number(),
      objetivo: z.number(),
      riesgo: z.string().optional(),
      rolesRequeridos: z.array(z.string()),
      descripcion: z.string().optional(),
    }),
  ),
});

async function Misiones() {
  const { misiones } = esquema.parse(await cargarCatalogoServidor(API_NEXO));
  return (
    <section className={estilos.misiones} id="misiones" aria-labelledby="titulo-misiones">
      <header className={estilos.encabezado}>
        <div>
          <p className="kicker">01 / El objetivo</p>
          <h2 id="titulo-misiones">La ciudad no espera.</h2>
        </div>
        <p>Conoce el objetivo y sus condiciones.<br />Abre una misión antes de reunir a tu equipo.</p>
      </header>
      {misiones.length === 0 && <p role="status">No hay misiones disponibles.</p>}
      <div className={estilos.lista}>
        {misiones.map((mision, indice) => (
          <article
            className={indice === 0 ? `${estilos.tarjeta} ${estilos.destacada}` : estilos.tarjeta}
            key={mision.id}
          >
            <div className={estilos.imagenMision}>
              <Image
                className={estilos.imagenTarjeta}
                src="/ciudad-misiones.png"
                alt=""
                width={1672}
                height={941}
                sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw"
              />
              <div className={estilos.insignias}>
                {mision.riesgo && <span className={estilos.riesgo}>Riesgo {mision.riesgo.toLocaleLowerCase("es")}</span>}
                {indice === 0 && <span className={estilos.recomendada}>Primera misión</span>}
              </div>
            </div>
            <div className={estilos.contenidoMision}>
              <p className={estilos.operacion}>Operación {String(mision.id).padStart(2, "0")}</p>
              <h3>{mision.nombre}</h3>
              {mision.descripcion && <p className={estilos.descripcion}>{mision.descripcion}</p>}
              <dl className={estilos.metricas}>
                <div>
                  <dt>Héroes</dt>
                  <dd>2–4</dd>
                </div>
                <div>
                  <dt>Créditos máx.</dt>
                  <dd>{mision.presupuesto}</dd>
                </div>
                <div>
                  <dt>Potencia mín.</dt>
                  <dd>{mision.objetivo}</dd>
                </div>
              </dl>
              <div className={estilos.roles}>
                <span>Necesitas</span>
                <ul aria-label="Roles requeridos">
                  {mision.rolesRequeridos.length === 0
                    ? <li>Sin roles específicos</li>
                    : mision.rolesRequeridos.map((rol) => <li key={rol}>{rol}</li>)}
                </ul>
              </div>
             <BriefingMision mision={mision} className={estilos.briefing} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function Campana() {
  return (
    <main className={estilos.campana}>
      <header className={estilos.portada}>
        <Image
          className={estilos.imagenPortada}
          src="/guardianes.png"
          alt=""
          width={1536}
          height={1024}
          preload
          sizes="100vw"
        />
        <div className={estilos.contenidoPortada}>
          <p className="kicker">Ciudad Nexo / Sector 07</p>
          <h1>El mañana necesita <span>un equipo.</span></h1>
          <p>
            Elige a quienes harán la diferencia.<br />
            Forma tu escuadrón. Protege la ciudad.
          </p>
          <a className={`boton-primario ${estilos.boton}`} href="#misiones">
            Elegir una misión <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>
      <aside className={estilos.franja} aria-label="Lema de NEXO">
        <small>Un universo original</small>
        <p>Distintos poderes. Un mismo propósito.</p>
        <small>Reto 04 / Frontend</small>
      </aside>
      <Suspense fallback={<p role="status">Cargando misiones…</p>}>
        <Misiones />
      </Suspense>
    </main>
  );
}