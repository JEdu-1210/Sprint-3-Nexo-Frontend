export type Stats = {
  fuerza: number;
  inteligencia: number;
  velocidad: number;
};

export type Media = (
  fuerza: number,
  inteligencia: number,
  velocidad: number,
) => number;

export const mediaJS: Media = (fuerza, inteligencia, velocidad) =>
  (fuerza + inteligencia + velocidad) / 3;

export function calcularPotencia(
  equipo: readonly Stats[],
  media: Media = mediaJS,
): number {
  const sumaDeMedias = equipo.reduce(
    (total, heroe) =>
      total +
      media(heroe.fuerza, heroe.inteligencia, heroe.velocidad),
    0,
  );

  return Math.round(sumaDeMedias);
}

export async function cargarMotor(url = "/potencia.wasm") {
  const inicio = performance.now();

  try {
    const respuesta = await fetch(url, { cache: "no-store" });

    if (!respuesta.ok) {
      throw new Error(`HTTP ${respuesta.status}`);
    }

    const { instance } = await WebAssembly.instantiateStreaming(respuesta);
    const funcionMedia = instance.exports.media;

    if (typeof funcionMedia !== "function") {
      throw new Error("El módulo no exporta la función media.");
    }

    const media: Media = (fuerza, inteligencia, velocidad) =>
      funcionMedia(fuerza, inteligencia, velocidad) as number;

    return {
      media,
      ms: performance.now() - inicio,
      error: "",
    };
  } catch (error) {
    return {
      media: mediaJS,
      ms: performance.now() - inicio,
      error:
        error instanceof Error ? error.message : "Falló la carga de WASM.",
    };
  }
}