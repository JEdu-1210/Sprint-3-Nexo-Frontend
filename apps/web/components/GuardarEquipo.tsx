"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useEquipo } from "../context/equipo";
import { useSesion } from "../context/sesion";
import { crearEquipo } from "../lib/servicios";
import estilos from "./Catalogo.module.css";

export function GuardarEquipo() {
  const { ids } = useEquipo();
  const { sesion } = useSesion();
  const [nombre, setNombre] = useState("");
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");
  const [resultado, setResultado] = useState("");
  async function guardar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (!sesion || guardando) return;
    setResultado("");
    setError("");
    if (nombre.trim().length < 3 || nombre.trim().length > 60) {
      setError("Escribe entre 3 y 60 caracteres.");
      return;
    }
    if (ids.length < 2 || ids.length > 4 || new Set(ids).size !== ids.length) {
      setError("Elige de 2 a 4 héroes distintos.");
      return;
    }
    setGuardando(true);
    try {
      const equipo = await crearEquipo(sesion.token, {
        nombre: nombre.trim(),
        integrantes: [...ids],
      });
      if (
        !equipo ||
        typeof equipo !== "object" ||
        !("nombre" in equipo) ||
        typeof equipo.nombre !== "string"
      )
        throw new Error(
          "Respuesta inesperada. Revisa Mis equipos antes de reintentar.",
        );
      setResultado("Equipo guardado: " + equipo.nombre);
      setNombre("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error de conexión");
    } finally {
      setGuardando(false);
    }
  }
  return (
    <section>
      <h2>Guardar equipo</h2>
      <p>Integrantes seleccionados: {ids.length}/4</p>
      {!sesion && (
        <p>
          <Link href="/ingresar">Inicia sesión</Link> para guardar el equipo.
        </p>
      )}
      <form onSubmit={guardar} className={estilos.filtros}>
        <label>
          Nombre del equipo
          <input
            required
            minLength={3}
            maxLength={60}
            value={nombre}
            disabled={guardando}
            onChange={(e) => {
              setNombre(e.target.value);
              setResultado("");
              setError("");
            }}
          />
        </label>
        <button type="submit" disabled={!sesion || guardando}>
          {guardando ? "Guardando…" : error ? "Reintentar" : "Guardar equipo"}
        </button>
      </form>
      {error && <p role="alert">{error}</p>}
      <p role="status">{resultado}</p>
    </section>
  );
}