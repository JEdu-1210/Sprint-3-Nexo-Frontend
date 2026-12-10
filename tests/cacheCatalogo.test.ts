import { expect, it, vi } from "vitest";
import { crearCacheCatalogo } from "../apps/web/lib/cacheCatalogo";

it("comparte la carga y conserva el resultado hasta invalidar", async () => {
  const cargar = vi.fn(async () => ["Nova"]);
  const cache = crearCacheCatalogo(cargar);
  const primera = cache.obtener();
  expect(cache.obtener()).toBe(primera);
  await primera;
  expect(await cache.obtener()).toEqual(["Nova"]);
  expect(cargar).toHaveBeenCalledTimes(1);
  cache.invalidar();
  await cache.obtener();
  expect(cargar).toHaveBeenCalledTimes(2);
});

it("reintenta después de fallar", async () => {
  const cargar = vi.fn(async () => 2).mockRejectedValueOnce(new Error("Red"));
  const cache = crearCacheCatalogo(cargar);
  await expect(cache.obtener()).rejects.toThrow("Red");
  expect(await cache.obtener()).toBe(2);
});

it.each([true, false])(
  "la carga anterior no altera la nueva, fallo=%s",
  async (fallo) => {
    let terminar!: () => void;
    const vieja = new Promise<number>((resolve, reject) => {
      terminar = () => (fallo ? reject(new Error("Red")) : resolve(1));
    });
    const cargar = vi.fn(async () => 2).mockReturnValueOnce(vieja);
    const cache = crearCacheCatalogo(cargar);
    const anterior = cache.obtener();
    cache.invalidar();
    expect(await cache.obtener()).toBe(2);
    terminar();
    await anterior.catch(() => undefined);
    expect(await cache.obtener()).toBe(2);
    expect(cargar).toHaveBeenCalledTimes(2);
  },
);