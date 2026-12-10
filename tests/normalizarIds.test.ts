import { expect, it } from "vitest";
import { normalizarIds } from "../packages/dominio/normalizarIds";

it("descarta entradas que no son arreglos", () => {
  expect(normalizarIds(null)).toEqual([]);
  expect(normalizarIds("2,9")).toEqual([]);
});

it("conserva solo enteros positivos únicos en su orden original", () => {
  const entrada = Object.freeze([9, "2", 0, -3, 1.5, true, NaN, Infinity, 2, 9]);
  expect(normalizarIds(entrada)).toEqual([9, 2]);
});