import { useEffect, useState } from "react";
import { cargarJSON } from "../../../packages/dominio/cargar";
import type { Heroe } from "../../../packages/dominio/tipos";
import type { EstadoCarga } from "../../../packages/dominio/estado";

export function useCatalogo(url: string) {
  const [carga, setCarga] = useState<EstadoCarga<Heroe[]>>({
    estado: "cargando",
  });

  const [intento, setIntento] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function cargarCatalogo() {
      setCarga({ estado: "cargando" });

      try {
        const [json, { esObjeto, esquemaCatalogo }] = await Promise.all([
          cargarJSON<unknown>(url, controller.signal),
          import("../../../packages/dominio/estado"),
        ]);

        if (!esObjeto(json) || !("heroes" in json)) {
          throw new Error("Catálogo inválido");
        }

        const resultado = esquemaCatalogo.safeParse(json);

        if (!resultado.success) {
          const campo = resultado.error.issues[0]?.path.join(".");
          throw new Error(`Dato inválido en el catálogo: ${campo}`);
        }

        if (!controller.signal.aborted) {
          setCarga({
            estado: "listo",
            datos: resultado.data.heroes,
          });
        }
      } catch (error: unknown) {
        if (controller.signal.aborted) return;

        setCarga({
          estado: "error",
          mensaje:
            error instanceof Error
              ? error.message
              : "Error al cargar el catálogo",
        });
      }
    }

    void cargarCatalogo();

    return () => controller.abort();
  }, [url, intento]);

  function reintentar() {
    setIntento((anterior) => anterior + 1);
  }

  return {
    carga,
    cargando: carga.estado === "cargando",
    heroes: carga.estado === "listo" ? carga.datos : [],
    error: carga.estado === "error" ? carga.mensaje : "",
    reintentar,
  };
}
