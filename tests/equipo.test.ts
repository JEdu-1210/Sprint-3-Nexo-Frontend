import { describe, it, expect } from "vitest";
import { equipoReducer } from "../packages/dominio/equipoReducer";

describe("Reglas del equipo", () => {
  it("añade un héroe", () => {
    const resultado = equipoReducer([], {
      tipo: "añadir",
      id: 1,
    });

    expect(resultado).toEqual([1]);
  });

  it("retira un héroe", () => {
    const resultado = equipoReducer([1, 2, 3], {
      tipo: "retirar",
      id: 2,
    });

    expect(resultado).toEqual([1, 3]);
  });

  it("vacía el equipo", () => {
    const resultado = equipoReducer([1, 2, 3], {
      tipo: "vaciar",
    });

    expect(resultado).toEqual([]);
  });

  it("evita héroes duplicados", () => {
    const resultado = equipoReducer([1, 2], {
      tipo: "añadir",
      id: 2,
    });

    expect(resultado).toEqual([1, 2]);
  });

  it("permite añadir el cuarto héroe", () => {
    const resultado = equipoReducer([1, 2, 3], {
      tipo: "añadir",
      id: 4,
    });

    expect(resultado).toEqual([1, 2, 3, 4]);
  });

  it("impide superar cuatro integrantes", () => {
    const resultado = equipoReducer([1, 2, 3, 4], {
      tipo: "añadir",
      id: 5,
    });

    expect(resultado).toEqual([1, 2, 3, 4]);
  });

  it("no modifica el array original", () => {
    const original = [1, 2];
    const copia = [...original];

    equipoReducer(original, { tipo: "añadir", id: 3 });
    expect(original).toEqual(copia);

    equipoReducer(original, { tipo: "retirar", id: 1 });
    expect(original).toEqual(copia);

    equipoReducer(original, { tipo: "vaciar" });
    expect(original).toEqual(copia);
  });
});
