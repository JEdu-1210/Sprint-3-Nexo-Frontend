import { describe, expect, it } from "vitest";
import { cumpleAA, contraste, luminancia } from "../packages/estilos/contraste";

describe("contraste WCAG de la paleta NEXO", () => {
  it("da 21 para negro y blanco, en cualquier orden", () => {
    expect(contraste("#000000", "#ffffff")).toBe(21);
    expect(contraste("#ffffff", "#000000")).toBe(21);
  });

  it("calcula el contraste del lima sobre el fondo", () => {
    expect(contraste("#c9ee85", "#0c181a")).toBe(13.82);
  });

  it("distingue texto normal y texto grande", () => {
    expect(cumpleAA("#777777", "#ffffff")).toBe(false);
    expect(cumpleAA("#777777", "#ffffff", true)).toBe(true);
  });

  it("comprueba texto principal, suave y tenue sobre superficie", () => {
    expect(cumpleAA("#eef1e8", "#142426")).toBe(true);
    expect(cumpleAA("#c0d0c6", "#142426")).toBe(true);
    expect(cumpleAA("#a4b5b3", "#142426")).toBe(true);
  });

  it("comprueba texto sobre acento lima y dorado", () => {
    expect(cumpleAA("#142320", "#c9ee85")).toBe(true);
    expect(cumpleAA("#142320", "#dfc48a")).toBe(true);
  });

  it("rechaza un hexadecimal inválido", () => {
    expect(() => luminancia("verde")).toThrow();
  });
});