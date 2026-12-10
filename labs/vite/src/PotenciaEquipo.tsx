import { useEffect, useState } from "react";
import {
  calcularPotencia,
  cargarMotor,
  mediaJS,
  type Media,
  type Stats,
} from "./potencia";

function medir(equipo: readonly Stats[], media: Media) {
  let suma = 0;
  const inicio = performance.now();

  for (let i = 0; i < 10_000; i++) {
    suma += calcularPotencia(equipo, media);
  }

  return {
    ms: performance.now() - inicio,
    suma,
  };
}

type Resultado = {
  clave: string;
  texto: string;
};

export function PotenciaEquipo({
  equipo,
}: {
  equipo: readonly Stats[];
}) {
  const [simularFallo, setSimularFallo] = useState(false);
  const [motor, setMotor] =
    useState<Awaited<ReturnType<typeof cargarMotor>>>();
  const [resultado, setResultado] = useState<Resultado>();

  const clave = JSON.stringify(equipo);

  useEffect(() => {
    let activo = true;
    const ruta = simularFallo
      ? "/potencia-inexistente.wasm"
      : "/potencia.wasm";

    cargarMotor(ruta).then((cargado) => {
      if (activo) setMotor(cargado);
    });

    return () => {
      activo = false;
    };
  }, [simularFallo]);

  function compararTiempos() {
    if (!motor || motor.error) return;

    const javascript = medir(equipo, mediaJS);
    const webAssembly = medir(equipo, motor.media);

    setResultado({
      clave,
      texto:
        `10.000 cálculos · JavaScript ${javascript.ms.toFixed(3)} ms · ` +
        `WASM ${webAssembly.ms.toFixed(3)} ms · ` +
        `WASM incluyendo carga ${(motor.ms + webAssembly.ms).toFixed(3)} ms · ` +
        (javascript.suma === webAssembly.suma
          ? "Resultados iguales"
          : "Resultados diferentes"),
    });
  }

  return (
    <section aria-label="Cálculo de potencia">
      <p aria-live="polite">
        Potencia del equipo: {calcularPotencia(equipo, motor?.media)}
      </p>

      <p role="status">
        {!motor
          ? "Cargando WebAssembly. JavaScript está disponible."
          : motor.error
            ? `JavaScript de respaldo. ${motor.error}`
            : `WebAssembly cargado en ${motor.ms.toFixed(3)} ms.`}
      </p>

      <button
        type="button"
        disabled={!motor || Boolean(motor.error) || equipo.length === 0}
        onClick={compararTiempos}
      >
        Comparar tiempos
      </button>{" "}

      <button
        type="button"
        onClick={() => {
          setMotor(undefined);
          setResultado(undefined);
          setSimularFallo((anterior) => !anterior);
        }}
      >
        {simularFallo ? "Restaurar WASM" : "Simular fallo"}
      </button>

      {resultado?.clave === clave && (
        <p role="status">{resultado.texto}</p>
      )}
    </section>
  );
}