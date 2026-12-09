"use client";

import type { Heroe } from "../../../packages/dominio/tipos";
import { useEquipo } from "../context/equipo";
import { EnlaceHeroe } from "./EnlaceHeroe";
import estilos from "./Catalogo.module.css";

type Props = { heroe: Heroe; seleccionada?: boolean };

export function TarjetaHeroe({ heroe, seleccionada }: Props) {
  const { ids, despachar } = useEquipo();
  const dentro = ids.includes(heroe.id);
  const llena = !dentro && ids.length >= 4;
  const arte = heroe.arte;
  const estadisticas = {
    Fuerza: heroe.fuerza,
    Inteligencia: heroe.inteligencia,
    Velocidad: heroe.velocidad,
  };
  return (
    <article
      className={estilos.tarjeta}
      data-seleccionada={seleccionada ?? dentro}
    >
      {arte && (
        <div
          className={estilos.retrato}
          role="img"
          aria-label={heroe.nombre}
          style={{
            backgroundImage: `url("${arte.retrato}")`,
            backgroundSize: `${arte.columnas * 100}% ${arte.filas * 100}%`,
            backgroundPosition: `${(arte.columna / Math.max(1, arte.columnas - 1)) * 100}% ${(arte.fila / Math.max(1, arte.filas - 1)) * 100}%`,
          }}
        />
      )}
      <div className={estilos.ficha}>
        <small>{heroe.rol}</small>
        <h2>
          <EnlaceHeroe heroe={heroe} />
        </h2>
        <p>{heroe.coste} créditos</p>
        <dl>
          {Object.entries(estadisticas).map(([nombre, valor]) => (
            <div key={nombre}>
              <dt>{nombre}</dt>
              <dd>{valor}</dd>
            </div>
          ))}
        </dl>
        <button
          type="button"
          disabled={llena}
          onClick={() =>
            despachar({ tipo: dentro ? "retirar" : "añadir", id: heroe.id })
          }
        >
          {dentro ? "Retirar" : llena ? "Equipo completo" : "Reclutar"}
        </button>
      </div>
    </article>
  );
}