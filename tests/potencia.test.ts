import { readFileSync } from "node:fs";
import { afterEach, expect, it, vi } from "vitest";
import {
  calcularPotencia,
  cargarMotor,
  mediaJS,
} from "../labs/vite/src/potencia";

afterEach(() => {
  vi.unstubAllGlobals();
});

it("compara WASM con JavaScript y redondea al final", async () => {
  const bytes = readFileSync(
    new URL("../labs/vite/public/potencia.wasm", import.meta.url),
  );

  vi.stubGlobal(
    "fetch",
    async () =>
      new Response(new Uint8Array(bytes), {
        headers: { "Content-Type": "application/wasm" },
      }),
  );

  const motor = await cargarMotor();

  expect(motor.error).toBe("");

  for (const [fuerza, inteligencia, velocidad] of [
    [0, 0, 0],
    [60, 61, 61],
    [1.5, 3.25, 5],
  ]) {
    expect(motor.media(fuerza, inteligencia, velocidad)).toBe(
      mediaJS(fuerza, inteligencia, velocidad),
    );
  }

  const heroe = { fuerza: 60, inteligencia: 61, velocidad: 61 };

  expect(calcularPotencia([heroe, heroe], motor.media)).toBe(121);
  expect(calcularPotencia([heroe, heroe], mediaJS)).toBe(121);
});

it("usa JavaScript cuando falla la descarga de WASM", async () => {
  vi.stubGlobal("fetch", async () => {
    throw new Error("Sin conexión");
  });

  const motor = await cargarMotor();

  expect(motor.media).toBe(mediaJS);
  expect(motor.media(60, 61, 61)).toBeCloseTo(60.666666);
});