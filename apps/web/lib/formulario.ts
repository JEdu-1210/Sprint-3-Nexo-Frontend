import { z } from "zod";

export const equipoSchema = z.object({
  nombre: z
    .string()
    .trim()
    .min(3, "Escribe al menos 3 caracteres.")
    .max(60, "Máximo 60 caracteres."),
  integrantes: z
    .array(z.number().int().positive())
    .min(2, "Selecciona al menos 2 héroes.")
    .max(4, "Máximo 4 héroes.")
    .refine((ids) => new Set(ids).size === ids.length, "Hay héroes repetidos."),
});

export function leerFormulario(form: FormData) {
  return equipoSchema.safeParse({
    nombre: form.get("nombre"),
    integrantes: form.getAll("integrantes").map(Number),
  });
}
