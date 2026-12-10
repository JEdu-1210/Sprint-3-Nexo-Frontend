"use client";

import { useState } from "react";
import type { Heroe } from "../../../packages/dominio/tipos";
import { crearCacheCatalogo } from "../lib/cacheCatalogo";
import { API_NEXO } from "../lib/config";
import { FiltrosCatalogo } from "./FiltrosCatalogo";

async function cargarHeroes(): Promise<Heroe[]> {
  const [{ cargarCatalogoServidor }, { esquemaCatalogo }] = await Promise.all([
    import("../lib/catalogoServidor"),
    import("../../../packages/dominio/estado"),
  ]);
  const datos = await cargarCatalogoServidor(API_NEXO);
  return esquemaCatalogo.parse(datos).heroes;
}

export function CatalogoPublico({ iniciales }: { iniciales: Heroe[] }) {
  const [heroes, setHeroes] = useState(iniciales);
  const [visible, setVisible] = useState(true);
  const [ocupado, setOcupado] = useState(false);
  const [error, setError] = useState("");
  const [aviso, setAviso] = useState("");
  const [cache] = useState(() => {
    let primera = true;
    const instancia = crearCacheCatalogo(async () => {
      if (primera) {
        primera = false;
        return iniciales;
      }
      return cargarHeroes();
    });
    // La primera lectura reutiliza los datos que ya entregó el servidor.
    void instancia.obtener();
    return instancia;
  });

  async function leer(actualizar: boolean) {
    setOcupado(true);
    setError("");
    setAviso("");
    const sinCache =
      new URLSearchParams(window.location.search).get("cache") === "0";
    if (actualizar || sinCache) cache.invalidar();
    const inicio = performance.now();
    try {
      const datos = await cache.obtener();
      const ms = (performance.now() - inicio).toFixed(2);
      setHeroes(datos);
      setVisible(true);
      setAviso(
        `Catálogo disponible · ${datos.length} héroes · Lectura en ${ms} ms`,
      );
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "No se pudo cargar el catálogo.",
      );
    } finally {
      setOcupado(false);
    }
  }

  return (
    <>
      <button type="button" disabled={ocupado} onClick={() => leer(true)}>
        Actualizar
      </button>{" "}
      <button
        type="button"
        disabled={ocupado}
        onClick={() => (visible ? setVisible(false) : leer(false))}
      >
        {visible ? "Ocultar catálogo" : "Mostrar catálogo"}
      </button>
      <p role="status">{ocupado ? "Cargando catálogo…" : aviso}</p>
      {error && (
        <div role="alert">
          {error}{" "}
          <button type="button" onClick={() => leer(false)}>
            Reintentar
          </button>
        </div>
      )}
      <div hidden={!visible}>
        <FiltrosCatalogo heroes={heroes} porPagina={6} />
      </div>
    </>
  );
}


