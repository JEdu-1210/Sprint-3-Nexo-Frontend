import { describe, expect, it } from "vitest";
import { sumarCreditos } from "../../packages/dominio/reclutar";

describe("Suma de créditos", () => {
  it("suma los créditos correctamente", () => {
    expect(sumarCreditos(20, 30, 40)).toBe(90);
  });

  it("devuelve cero sin argumentos", () => {
    expect(sumarCreditos()).toBe(0);
  });
});
