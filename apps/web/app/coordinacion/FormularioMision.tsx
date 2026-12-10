"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { useSesion } from "../../context/sesion";
import { API_NEXO } from "../../lib/config";
import { privada } from "../../lib/privada";
import estilos from "./Coordinacion.module.css";

type Lugar = { id: number; nombre: string };

const esquema = z.object({
  nombre: z.string().trim().min(1, "Escribe un nombre para la misión."),
  lugarId: z.number().int().positive("Elige un lugar."),
  presupuesto: z.number().int("Usa un número entero.").min(1).max(1000),
  objetivo: z.number().int("Usa un número entero.").min(1).max(400),
  rolesRequeridos: z
    .array(z.string())
    .refine(
      (roles) => new Set(roles).size === roles.length,
      "Los roles no se pueden repetir.",
    ),
});

type Campo = keyof z.infer<typeof esquema>;
type Errores = Partial<Record<Campo, string>>;

const esquemaError = z.object({
  mensaje: z.string().optional(),
  errores: z
    .record(z.string(), z.union([z.string(), z.array(z.string())]))
    .optional(),
});
const respuestaError = esquemaError.extend({ error: esquemaError.optional() });
const campos = esquema.keyof();

export function FormularioMision({
  lugares,
  roles,
}: {
  lugares: Lugar[];
  roles: string[];
}) {
  const { sesion } = useSesion();

  if (!sesion) {
    return (
      <p>
        <Link href="/ingresar?volver=coordinacion">Inicia sesión</Link>
      </p>
    );
  }

  if (sesion.usuario.rol !== "coordinador") {
    return (
      <p role="alert">
        Acceso denegado. Necesitas una cuenta coordinadora para publicar.
      </p>
    );
  }

  return (
    <Formulario
      key={sesion.usuario.id}
      token={sesion.token}
      lugares={lugares}
      roles={roles}
    />
  );
}

function Formulario({
  token,
  lugares,
  roles,
}: {
  token: string;
  lugares: Lugar[];
  roles: string[];
}) {
  const [publicando, setPublicando] = useState(false);
  const [errores, setErrores] = useState<Errores>({});
  const [error, setError] = useState("");
  const [confirmacion, setConfirmacion] = useState("");

  async function publicar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (publicando) return;

    const formulario = evento.currentTarget;
    const camposFormulario = new FormData(formulario);
    const datos = esquema.safeParse({
      nombre: camposFormulario.get("nombre"),
      lugarId: Number(camposFormulario.get("lugarId")),
      presupuesto: Number(camposFormulario.get("presupuesto")),
      objetivo: Number(camposFormulario.get("objetivo")),
      rolesRequeridos: camposFormulario.getAll("rolesRequeridos"),
    });

    setErrores({});
    setError("");
    setConfirmacion("");

    if (!datos.success) {
      const { fieldErrors } = z.flattenError(datos.error);
      setErrores({
        nombre: fieldErrors.nombre?.[0],
        lugarId: fieldErrors.lugarId?.[0],
        presupuesto: fieldErrors.presupuesto?.length
          ? "Escribe un número entero de 1 a 1000."
          : undefined,
        objetivo: fieldErrors.objetivo?.length
          ? "Escribe un número entero de 1 a 400."
          : undefined,
        rolesRequeridos: fieldErrors.rolesRequeridos?.[0],
      });
      return;
    }

    setPublicando(true);
    try {
      const respuesta = await privada(
        `${API_NEXO.replace(/\/$/, "")}/misiones`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(datos.data),
        },
        token,
      );

      if (respuesta.status === 201) {
        formulario.reset();
        setConfirmacion(`Misión publicada: ${datos.data.nombre}`);
        return;
      }

      if (respuesta.status === 403) {
        setError("Acceso denegado.");
        return;
      }

      const cuerpo = respuestaError.safeParse(
        await respuesta.json().catch(() => null),
      );
      const detalle = cuerpo.success
        ? (cuerpo.data.error ?? cuerpo.data)
        : undefined;

      if (respuesta.status === 400 && detalle?.errores) {
        const erroresApi: Errores = {};
        for (const [clave, valor] of Object.entries(detalle.errores)) {
          const campo = campos.safeParse(clave);
          if (campo.success)
            erroresApi[campo.data] =
              typeof valor === "string" ? valor : valor.join(" ");
        }
        setErrores(erroresApi);
      }

      setError(
        detalle?.mensaje ??
          `No se pudo publicar la misión (HTTP ${respuesta.status}).`,
      );
    } catch {
      setError("No se pudo conectar con la API. Intenta de nuevo.");
    } finally {
      setPublicando(false);
    }
  }

  return (
    <form className={estilos.formulario} noValidate onSubmit={publicar}>
      <label>
        Nombre de la misión
        <input name="nombre" aria-invalid={Boolean(errores.nombre)} required />
        {errores.nombre && <span role="alert">{errores.nombre}</span>}
      </label>
      <label>
        Lugar
        <select name="lugarId" aria-invalid={Boolean(errores.lugarId)} required>
          <option value="">Selecciona un lugar</option>
          {lugares.map((lugar) => (
            <option key={lugar.id} value={lugar.id}>
              {lugar.nombre}
            </option>
          ))}
        </select>
        {errores.lugarId && <span role="alert">{errores.lugarId}</span>}
      </label>
      <label>
        Presupuesto máximo (1 a 1000)
        <input
          name="presupuesto"
          type="number"
          min={1}
          max={1000}
          aria-invalid={Boolean(errores.presupuesto)}
          required
        />
        {errores.presupuesto && <span role="alert">{errores.presupuesto}</span>}
      </label>
      <label>
        Potencia mínima (1 a 400)
        <input
          name="objetivo"
          type="number"
          min={1}
          max={400}
          aria-invalid={Boolean(errores.objetivo)}
          required
        />
        {errores.objetivo && <span role="alert">{errores.objetivo}</span>}
      </label>
      <fieldset>
        <legend>Roles requeridos</legend>
        {roles.map((rol) => (
          <label key={rol} className={estilos.rol}>
            <input type="checkbox" name="rolesRequeridos" value={rol} />
            {rol}
          </label>
        ))}
        {errores.rolesRequeridos && (
          <p role="alert">{errores.rolesRequeridos}</p>
        )}
      </fieldset>
      <button
        className="boton-primario"
        type="submit"
        disabled={publicando || !lugares.length}
      >
        {publicando ? "Publicando…" : "Publicar misión"}
      </button>
      {!lugares.length && (
        <p role="status">El catálogo no tiene lugares disponibles.</p>
      )}
      {error && <p role="alert">{error}</p>}
      {confirmacion && <p role="status">{confirmacion}</p>}
    </form>
  );
}
