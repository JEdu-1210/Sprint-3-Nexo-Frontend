export function crearCacheCatalogo<T>(
  cargar: () => Promise<T>
) {
  let actual: Promise<T> | undefined;

  function obtener(): Promise<T> {
    if (actual) {
      return actual;
    }

    const peticion = (async () => cargar())();

    actual = peticion;

    peticion.catch(() => {
      if (actual === peticion) {
        actual = undefined;
      }
    });

    return peticion;
  }

  function invalidar() {
    actual = undefined;
  }

  return { obtener, invalidar };
}