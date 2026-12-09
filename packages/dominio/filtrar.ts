import type { Heroe } from "./tipos";

export const filtrarHeroes = (heroes: Heroe[], texto: string): Heroe[] => {
  const busqueda = texto.trim().toLowerCase();
  return heroes.filter((heroe) =>
    heroe.nombre.toLowerCase().includes(busqueda),
  );
};
