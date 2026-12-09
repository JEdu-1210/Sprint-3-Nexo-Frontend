export function probarReducer(
  reducer: (
    estado: number[],
    accion: { tipo: string; id?: number },
  ) => number[],
): boolean {
  try {
    function comprobar(
      estado: number[],
      accion: { tipo: string; id?: number },
      esperado: number[],
    ): boolean {
      const copia = [...estado];
      const resultado = reducer(estado, accion);

      return (
        Array.isArray(resultado) &&
        JSON.stringify(resultado) === JSON.stringify(esperado) &&
        JSON.stringify(estado) === JSON.stringify(copia)
      );
    }

    return (
      comprobar([], { tipo: "añadir", id: 1 }, [1]) &&
      comprobar([1], { tipo: "añadir", id: 2 }, [1, 2]) &&
      comprobar([1, 2], { tipo: "añadir", id: 2 }, [1, 2]) &&
      comprobar([1, 2, 3], { tipo: "añadir", id: 4 }, [1, 2, 3, 4]) &&
      comprobar([1, 2, 3, 4], { tipo: "añadir", id: 5 }, [1, 2, 3, 4]) &&
      comprobar([1, 2, 3], { tipo: "retirar", id: 2 }, [1, 3]) &&
      comprobar([1, 2, 3], { tipo: "vaciar" }, [])
    );
  } catch {
    return false;
  }
}
