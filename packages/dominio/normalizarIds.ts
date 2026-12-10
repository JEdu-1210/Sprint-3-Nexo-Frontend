export function normalizarIds(valor: unknown): number[] {
  if (!Array.isArray(valor)) return [];

  const ids = new Set<number>();

  for (const id of valor) {
    if (typeof id === "number" && Number.isInteger(id) && id > 0) {
      ids.add(id);
    }
  }

  return Array.from(ids);
}