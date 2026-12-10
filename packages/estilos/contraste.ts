type RGB = [number, number, number];

function obtenerCanales(hex: string): RGB {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) {
    throw new Error(`Color hexadecimal inválido: ${hex}`);
  }

  return [
    Number.parseInt(hex.slice(1, 3), 16) / 255,
    Number.parseInt(hex.slice(3, 5), 16) / 255,
    Number.parseInt(hex.slice(5, 7), 16) / 255,
  ];
}

function linealizar(canal: number): number {
  if (canal <= 0.04045) {
    return canal / 12.92;
  }

  return ((canal + 0.055) / 1.055) ** 2.4;
}

export function luminancia(hex: string): number {
  const [rojo, verde, azul] = obtenerCanales(hex);

  return (
    0.2126 * linealizar(rojo) +
    0.7152 * linealizar(verde) +
    0.0722 * linealizar(azul)
  );
}

export function contraste(colorA: string, colorB: string): number {
  const luminanciaA = luminancia(colorA);
  const luminanciaB = luminancia(colorB);
  const clara = Math.max(luminanciaA, luminanciaB);
  const oscura = Math.min(luminanciaA, luminanciaB);

  return Number(((clara + 0.05) / (oscura + 0.05)).toFixed(2));
}

export function cumpleAA(
  colorTexto: string,
  colorFondo: string,
  grande = false,
): boolean {
  const minimo = grande ? 3 : 4.5;
  return contraste(colorTexto, colorFondo) >= minimo;
}