"use client";

import type { Heroe } from "../../../../../packages/dominio/tipos";
import { useEquipo } from "../../../context/equipo";
import estilos from "./Formacion.module.css";

export function CuartelOperaciones({
  heroes,
  riesgo,
}: {
  heroes: Heroe[];
  riesgo?: string;
}) {
  const { ids } = useEquipo();

  return (
    <section className={estilos.cuartel} aria-labelledby="titulo-cuartel">
      <header className={estilos.estado}>
        <h2 id="titulo-cuartel">Cuartel de operaciones</h2>
        <p aria-live="polite">
          {ids.length}/4 unidades{riesgo ? ` · ${riesgo}` : ""}
        </p>
      </header>
      <ol className={estilos.plazas}>
        {Array.from({ length: 4 }, (_, indice) => {
          const id = ids[indice];
          const heroe = heroes.find((item) => item.id === id);

          return (
            <li className={estilos.plaza} key={indice}>
              {id === undefined ? (
                <a href="#arsenal" aria-label={`Ir al arsenal para la plaza ${indice + 1}`}>
                  <span className={estilos.marca} aria-hidden="true">+</span>
                  <span>Reclutar unidad</span>
                </a>
              ) : (
                <div className={estilos.unidad}>
                  <span className={estilos.marca} aria-hidden="true">
                    {heroe?.nombre.slice(0, 1) ?? "?"}
                  </span>
                  <strong>{heroe?.nombre ?? "Héroe no disponible"}</strong>
                </div>
              )}
              <small>Plaza {indice + 1}</small>
            </li>
          );
        })}
      </ol>
      <p className={estilos.guia}>Recluta héroes en el arsenal para completar tu escuadrón.</p>
    </section>
  );
}