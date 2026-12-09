"use client";
import { useRef, useState } from "react";
import { consultarMision } from "../lib/consultas";
import type { Mision } from "../../../packages/dominio/tipos";

export function DetalleMision({ mision }: { mision: Mision }) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const boton = useRef<HTMLButtonElement>(null);
  const [datos, setDatos] =
    useState<Awaited<ReturnType<typeof consultarMision>>>(null);
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);
  async function cargar() {
    if (cargando) return;
    setError("");
    setCargando(true);
    try {
      const info = await consultarMision(mision.id);
      if (!info) throw Error("Misión no encontrada.");
      setDatos(info);
    } catch (e) {
      setError(
        e instanceof TypeError
          ? "No se pudo conectar con la API."
          : e instanceof Error
            ? e.message
            : "Error de consulta.",
      );
    } finally {
      setCargando(false);
    }
  }
  return (
    <>
      <button
        ref={boton}
        type="button"
        onClick={() => {
          dialogo.current?.showModal();
          if (!datos) void cargar();
        }}
      >
        Ver detalles de la misión
      </button>
      <dialog
        ref={dialogo}
        onClose={() => boton.current?.focus()}
        aria-labelledby="titulo-mision"
        style={{
          margin: "auto",
          padding: "1.5rem",
          background: "#14282b",
          color: "white",
          borderRadius: "1rem",
          width: "min(92vw,32rem)",
          maxHeight: "85vh",
          overflow: "auto",
        }}
      >
        <h2 id="titulo-mision">{datos?.nombre ?? mision.nombre}</h2>
        <button type="button" onClick={() => dialogo.current?.close()}>
          Cerrar
        </button>
        {cargando && <p role="status">Consultando misión…</p>}
        {error && (
          <>
            <p role="alert">{error}</p>
            <button type="button" onClick={cargar}>
              Reintentar
            </button>
          </>
        )}
        {datos && (
          <>
            <p>Lugar: {datos.lugar.nombre}</p>
            <p>Presupuesto: {mision.presupuesto} créditos</p>
            <p>Potencia objetivo: {mision.objetivo}</p>
            <p>Roles requeridos: {mision.rolesRequeridos.join(", ")}</p>
            <h3>Héroes compatibles</h3>
            {datos.heroes.length === 0 && <p>Sin héroes compatibles.</p>}
            <ul>
              {datos.heroes.map((h) => (
                <li key={h.id}>
                  {h.nombre} · {h.rol}
                </li>
              ))}
            </ul>
          </>
        )}
      </dialog>
    </>
  );
}