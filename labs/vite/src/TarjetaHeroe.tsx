import type { Heroe } from "../../../packages/dominio/tipos";

type Props = {
  heroe: Heroe;
  onReclutar: (heroe: Heroe) => void;
};

export function TarjetaHeroe({ heroe, onReclutar }: Props) {
  const arte = heroe.arte;
  const estadisticas = {
    Fuerza: heroe.fuerza,
    Inteligencia: heroe.inteligencia,
    Velocidad: heroe.velocidad,
  };

  return (
    <article>
      {arte && (
        <div
          className="retrato"
          role="img"
          aria-label={heroe.nombre}
          style={{
            backgroundImage: `url(${arte.retrato})`,
            backgroundSize: `${arte.columnas * 100}% ${arte.filas * 100}%`,
            backgroundPosition: `${(arte.columna / Math.max(1, arte.columnas - 1)) * 100}% ${(arte.fila / Math.max(1, arte.filas - 1)) * 100}%`,
          }}
        />
      )}

      <div className="ficha">
        <small>{heroe.rol}</small>
        <h3>{heroe.nombre}</h3>
        <p>{heroe.id}</p>
        <p>{heroe.coste} créditos</p>
        {Object.entries(estadisticas).map(([nombre, valor]) => (
          <p key={nombre}>
            {nombre}: {valor}
          </p>
        ))}
        <button type="button" onClick={() => onReclutar(heroe)}>
          Reclutar
        </button>
      </div>
    </article>
  );
}
