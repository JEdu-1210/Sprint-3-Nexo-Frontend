type Registro = Record<string, unknown>;

export function revisarEntrega(evidencias: unknown): {
  lista: boolean;
  faltantes: number[];
} {
  const listaEvidencias: unknown[] = Array.isArray(evidencias)
    ? evidencias
    : [];

  const pasos = Array.from({ length: 29 }, (_, indice) => indice + 1);

  const faltantes = pasos.filter((paso) => {
    const delPaso = listaEvidencias.filter(
      (evidencia): evidencia is Registro =>
        typeof evidencia === "object" &&
        evidencia !== null &&
        "paso" in evidencia &&
        evidencia.paso === paso,
    );

    if (delPaso.length !== 1) {
      return true;
    }

    return !["ruta", "simbolo", "prueba"].every(
      (campo) =>
        typeof delPaso[0][campo] === "string" &&
        delPaso[0][campo].trim().length > 0,
    );
  });

  return {
    lista: faltantes.length === 0,
    faltantes,
  };
}