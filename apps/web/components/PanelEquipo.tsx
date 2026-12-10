"use client";

import type { Heroe, Mision } from "../../../packages/dominio/tipos";
import { resumirEquipo } from "../../../packages/dominio/resumir";
import { useEquipo } from "../context/equipo";
import estilos from "./PanelEquipo.module.css";

type Props = {
  heroes: Heroe[];
  mision: Mision & { descripcion?: string; riesgo?: string };
};

export function PanelEquipo({ heroes, mision }: Props) {
  const { ids, despachar } = useEquipo();
  const puestos = ids.map((id) => heroes.find((h) => h.id === id));
  const equipo = puestos.filter((h): h is Heroe => h !== undefined);
  const { coste, potencia, roles } = resumirEquipo(equipo);
  const faltan = mision.rolesRequeridos.filter((rol) => !roles.includes(rol));
  const saldo = mision.presupuesto - coste;
  const problemas: string[] = [];
  if (ids.length < 2)
    problemas.push(
      `Faltan ${2 - ids.length} ${ids.length === 1 ? "héroe" : "héroes"} para el mínimo.`,
    );
  if (ids.length > 4 || new Set(ids).size !== ids.length)
    problemas.push("Elige hasta cuatro héroes distintos.");
  if (equipo.length !== ids.length)
    problemas.push("Retira los héroes no disponibles.");
  if (saldo < 0)
    problemas.push(`Excedes el presupuesto por ${-saldo} créditos.`);
  if (potencia < mision.objetivo)
    problemas.push(`Faltan ${mision.objetivo - potencia} puntos de potencia.`);
  if (faltan.length) problemas.push(`Roles pendientes: ${faltan.join(", ")}.`);
  return (
    <aside className={`panel-equipo ${estilos.panel}`} aria-label="Planificador de misión">
      <header>
        <div className={estilos.encabezado}>
          <p className="kicker">Planificador de misión</p>
          <span className={estilos.estado}>
            {problemas.length ? "En preparación" : "Equipo listo"}
          </span>
        </div>
        <h2>{mision.nombre}</h2>
        {mision.descripcion && <p className={estilos.descripcion}>{mision.descripcion}</p>}
      </header>

      <details className={estilos.requisitos}>
        <summary>Ver requisitos de esta misión</summary>
        <p>Incluye de dos a cuatro héroes distintos y al menos uno de cada rol obligatorio.</p>
      </details>
      <div className={estilos.ficha}>
        <p>2–4 héroes · Máx. {mision.presupuesto} cr. · Mín. {mision.objetivo} pts</p>
        <p>Roles: <strong>{mision.rolesRequeridos.join(" + ") || "Sin roles obligatorios"}</strong></p>
      </div>
      <dl className={estilos.datos}>
        {mision.riesgo && <div><dt>Riesgo</dt><dd>{mision.riesgo}</dd></div>}
        <div><dt>Objetivo</dt><dd>{mision.objetivo} pts</dd></div>
      </dl>

      <div className={estilos.formacion}>
        <h3>Tu formación <span>{ids.length}/4</span></h3>
        <button type="button" disabled={!ids.length} onClick={() => despachar({ tipo: "vaciar" })}>
          Vaciar
        </button>
      </div>
      <ol className={estilos.puestos}>
        {Array.from({ length: 4 }, (_, i) => {
          const id = ids[i];
          const heroe = puestos[i];
          const nombre = heroe?.nombre ?? `Héroe ${id} no disponible`;
          return (
            <li key={i}>
              <span className={estilos.numero} aria-hidden="true">{id === undefined ? "+" : i + 1}</span>
              {id === undefined ? (
                <span>Recluta un agente</span>
              ) : (
                <>
                  <div>
                    <strong>{nombre}</strong>
                    {heroe && (
                      <small>
                        {heroe.rol} · {heroe.coste} créditos
                      </small>
                    )}
                  </div>
                  <button
                    type="button"
                    aria-label={`Retirar a ${nombre}`}
                    onClick={() => despachar({ tipo: "retirar", id })}
                  >
                    Retirar
                  </button>
                </>
              )}
            </li>
          );
        })}
      </ol>
      <div className={estilos.mediciones}>
        <div data-excedido={saldo < 0}>
          <p>Presupuesto <span><strong>{coste}</strong> / {mision.presupuesto} cr.</span></p>
          <progress aria-label="Presupuesto utilizado" max={Math.max(1, mision.presupuesto)} value={coste} />
        </div>
        <div>
          <p>Potencia del equipo <span><strong>{potencia}</strong> / {mision.objetivo}</span></p>
          <progress aria-label="Potencia alcanzada" max={Math.max(1, mision.objetivo)} value={potencia} />
        </div>
      </div>
      <p className={estilos.roles}>Roles del equipo: {roles.join(", ") || "Sin roles"}</p>
      <div
        role="status"
        aria-atomic="true"
        className={estilos.aviso}
        data-valido={!problemas.length}
      >
        {problemas.length ? (
          <ul>
            {problemas.map((texto) => (
              <li key={texto}>{texto}</li>
            ))}
          </ul>
        ) : (
          <strong>El equipo cumple los requisitos de la misión.</strong>
        )}
      </div>
      <footer className={estilos.pie}>
        <p className="kicker">Preparando el despliegue</p>
        <a className="boton-primario" href="#arsenal">Volver al arsenal <span aria-hidden="true">↗</span></a>
      </footer>
    </aside>
  );
}