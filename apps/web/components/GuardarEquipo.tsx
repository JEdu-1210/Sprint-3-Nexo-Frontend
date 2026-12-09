"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import type { Heroe, Mision } from "../../../packages/dominio/tipos";
import { resumirEquipo } from "../../../packages/dominio/resumir";
import { useEquipo } from "../context/equipo";
import { useSesion } from "../context/sesion";
import { crearEquipo } from "../lib/operaciones";
import { equipoSchema } from "../lib/formulario";
import css from "./Catalogo.module.css";

type Props = { heroes: Heroe[]; mision: Mision };
type Datos = z.infer<typeof equipoSchema>;

export function GuardarEquipo({ heroes, mision }: Props) {
  const { ids, despachar } = useEquipo();
  const { sesion } = useSesion();
  const [confirmacion, setConfirmacion] = useState("");
  const esquema = equipoSchema.superRefine(({ integrantes }, ctx) => {
    const equipo = heroes.filter((h) => integrantes.includes(h.id));
    const { coste, potencia, roles } = resumirEquipo(equipo);
    const faltan = mision.rolesRequeridos.filter((r) => !roles.includes(r));
    const motivos: string[] = [];
    if (equipo.length !== integrantes.length)
      motivos.push("Hay héroes no disponibles.");
    if (coste > mision.presupuesto)
      motivos.push(
        `Excedes el presupuesto por ${coste - mision.presupuesto} créditos.`,
      );
    if (faltan.length) motivos.push(`Faltan roles: ${faltan.join(", ")}.`);
    if (potencia < mision.objetivo)
      motivos.push(`Faltan ${mision.objetivo - potencia} puntos de potencia.`);
    if (motivos.length)
      ctx.addIssue({
        code: "custom",
        path: ["integrantes"],
        message: motivos.join(" "),
      });
  });
  const {
    register,
    control,
    setValue,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting, isSubmitted },
  } = useForm<Datos>({
    resolver: zodResolver(esquema),
    defaultValues: { nombre: "", integrantes: ids },
  });
  useEffect(() => {
    setValue("integrantes", ids, { shouldValidate: isSubmitted });
  }, [ids, setValue, isSubmitted, mision.id]);
  async function guardar(datos: Datos) {
    if (!sesion) return;
    setConfirmacion("");
    try {
      const equipo = await crearEquipo(sesion.token, datos);
      setConfirmacion("Equipo guardado: " + equipo.nombre);
      setValue("nombre", "");
    } catch (e) {
      setError("root.servidor", {
        message:
          e instanceof Error ? e.message : "No se pudo guardar el equipo.",
      });
    }
  }
  return (
    <section>
      <h2>Guardar equipo</h2>
      {!sesion && (
        <p>
          <Link href="/ingresar">Inicia sesión</Link> para guardar.
        </p>
      )}
      <form className={css.filtros} noValidate onSubmit={handleSubmit(guardar)}>
        <label>
          Nombre del equipo
          <input
            {...register("nombre")}
            disabled={isSubmitting}
            aria-invalid={!!errors.nombre}
            onInput={() => setConfirmacion("")}
          />
          {errors.nombre && <span role="alert">{errors.nombre.message}</span>}
        </label>
        <Controller
          name="integrantes"
          control={control}
          render={({ field, fieldState }) => (
            <fieldset
              disabled={isSubmitting}
              style={{ minWidth: 0, width: "100%" }}
            >
              <legend>Integrantes ({ids.length}/4)</legend>
              {ids.map((id, i) => (
                <label key={id}>
                  Puesto {i + 1}
                  <select
                    ref={i === 0 ? field.ref : undefined}
                    name={field.name}
                    value={id}
                    onBlur={field.onBlur}
                    onChange={(e) => {
                      const nuevo = Number(e.target.value);
                      const siguientes = ids.filter((x) => x !== id);
                      if (nuevo) siguientes.splice(i, 0, nuevo);
                      despachar({ tipo: "vaciar" });
                      siguientes.forEach((id) =>
                        despachar({ tipo: "añadir", id }),
                      );
                      setConfirmacion("");
                    }}
                  >
                    <option value="">Retirar del equipo</option>
                    {heroes
                      .filter((h) => h.id === id || !ids.includes(h.id))
                      .map((h) => (
                        <option key={h.id} value={h.id}>
                          {h.nombre}
                        </option>
                      ))}
                  </select>
                </label>
              ))}
              {ids.length < 4 && (
                <label>
                  Añadir integrante
                  <select
                    ref={ids.length === 0 ? field.ref : undefined}
                    value=""
                    onChange={(e) => {
                      if (e.target.value)
                        despachar({
                          tipo: "añadir",
                          id: Number(e.target.value),
                        });
                      setConfirmacion("");
                    }}
                  >
                    <option value="">Selecciona un héroe</option>
                    {heroes
                      .filter((h) => !ids.includes(h.id))
                      .map((h) => (
                        <option key={h.id} value={h.id}>
                          {h.nombre}
                        </option>
                      ))}
                  </select>
                </label>
              )}
              {fieldState.error && (
                <p role="alert">
                  {fieldState.error.message ?? fieldState.error.root?.message}
                </p>
              )}
            </fieldset>
          )}
        />
        <button type="submit" disabled={!sesion || isSubmitting}>
          {isSubmitting ? "Guardando…" : "Guardar equipo"}
        </button>
        {errors.root?.servidor && (
          <p role="alert">{errors.root.servidor.message}</p>
        )}
        <p role="status">{confirmacion}</p>
      </form>
    </section>
  );
}
