import type { Heroe } from "./tipos";

export function reclutar(equipo: Heroe[], heroe: Heroe): Heroe[] {
  const existe = equipo.some((h) => h.id === heroe.id);

  if (existe || equipo.length >= 4) {
    return equipo;
  }

  return [...equipo, heroe];
}

export function sumarCreditos(...costes: number[]): number {
  return costes.reduce((total, coste) => total + coste, 0);
}
