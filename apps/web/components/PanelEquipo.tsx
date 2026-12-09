"use client";

import type { Heroe, Mision } from "../../../packages/dominio/tipos";
import { resumirEquipo } from "../../../packages/dominio/resumir";
import { useEquipo } from "../context/equipo";
import estilos from "./PanelEquipo.module.css";

type Props = { heroes: Heroe[]; mision: Mision };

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
    <aside className={`panel-equipo ${estilos.panel}`} aria-label="Tu equipo">
      <p className="kicker">
        Misión {mision.id} · {ids.length} de 4 héroes
      </p>
      <h2>Tu escuadrón</h2>
      <ol className={estilos.puestos}>
        {Array.from({ length: 4 }, (_, i) => {
          const id = ids[i];
          const heroe = puestos[i];
          const nombre = heroe?.nombre ?? `Héroe ${id} no disponible`;
          return (
            <li key={i}>
              <span className={estilos.numero}>{i + 1}</span>
              {id === undefined ? (
                <span>Puesto libre</span>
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
      <button
        type="button"
        disabled={!ids.length}
        onClick={() => despachar({ tipo: "vaciar" })}
      >
        Vaciar equipo
      </button>
      <h3>Requisitos de la misión</h3>
      <dl>
        <div>
          <dt>Coste</dt>
          <dd>
            {coste} / {mision.presupuesto} créditos
          </dd>
        </div>
        <div>
          <dt>Potencia</dt>
          <dd>
            {potencia} / {mision.objetivo}
          </dd>
        </div>
      </dl>
      <p>Roles del equipo: {roles.join(", ") || "Sin roles"}</p>
      <p>Roles requeridos: {mision.rolesRequeridos.join(", ") || "Ninguno"}</p>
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
    </aside>
  );
}