import { reclutar, sumarCreditos } from "../../packages/dominio/reclutar.ts";
import type { Heroe } from "../../packages/dominio/tipos.ts";

const heroe: Heroe = {
  id: 1,
  nombre: "Prueba",
  rol: "Control",
  coste: 20,
  fuerza: 50,
  inteligencia: 60,
  velocidad: 70,
};

const original: Heroe[] = [];
Object.freeze(original);

const resultado = reclutar(original, heroe);

if (original.length !== 0 || resultado.length !== 1 || resultado === original) {
  throw new Error("El equipo original fue modificado o no se creó una copia");
}

if (sumarCreditos(20, 30, 40) !== 90) {
  throw new Error("La suma de créditos es incorrecta");
}

console.log("Pruebas de inmutabilidad y suma superadas");
