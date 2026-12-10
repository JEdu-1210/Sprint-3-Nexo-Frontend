"use client";

import type { Heroe } from "../../../packages/dominio/tipos";
import { useEquipo } from "../context/equipo";
import { EnlaceHeroe } from "./EnlaceHeroe";
import estilos from "./Catalogo.module.css";
import styles from "./TarjetaHeroe.module.css";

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
      className={`${styles.tarjeta} ${seleccionada ? styles.seleccionada : ""}`}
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
      <div className={styles.cuerpo}>
        <small className={styles.rol}>{heroe.rol}</small>

        <h2 className={styles.nombre}>
          <EnlaceHeroe heroe={heroe} />
        </h2>

        <p>{heroe.coste} créditos</p>
        {/* conserva aquí la lista de estadísticas */}

        <button
          className="boton-primario"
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
