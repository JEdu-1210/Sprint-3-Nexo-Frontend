"use client";

import type { FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { filtrarHeroes } from "../../../packages/dominio/filtrar";
import { serializarFiltros } from "../../../packages/dominio/filtros";
import type { Heroe } from "../../../packages/dominio/tipos";
import { useEquipo } from "../context/equipo";
import { TarjetaHeroe } from "./TarjetaHeroe";
import estilos from "./Catalogo.module.css";

export function FiltrosCatalogo({
  heroes,
  porPagina,
}: {
  heroes: Heroe[];
  porPagina?: number;
}) {
  const parametros = useSearchParams();
  const { ids } = useEquipo();
  const nombre = parametros.get("nombre") ?? "";
  const roles = [...new Set(heroes.map((heroe) => heroe.rol))];
  const solicitado = parametros.get("rol") ?? "";
  const rol = roles.includes(solicitado) ? solicitado : "";
  const visibles = filtrarHeroes(heroes, nombre).filter(
    (heroe) => !rol || heroe.rol === rol,
  );

  const cantidad = porPagina ?? Math.max(1, heroes.length);
  const paginas = Math.max(1, Math.ceil(visibles.length / cantidad));
  const pedida = Number(parametros.get("pagina"));
  const pagina =
    Number.isSafeInteger(pedida) && pedida > 0 ? Math.min(pedida, paginas) : 1;
  const inicio = (pagina - 1) * cantidad;
  const actuales = visibles.slice(inicio, inicio + cantidad);
  function ir(destino: number) {
    const consulta = new URLSearchParams(parametros.toString());
    consulta.set("pagina", String(destino));
    window.history.pushState(null, "", "?" + consulta.toString());
  }

  function aplicar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const datos = new FormData(evento.currentTarget);
    const texto = String(datos.get("nombre") ?? "").trim();
    const filtro = String(datos.get("rol") ?? "");
    const consulta = serializarFiltros(texto, filtro);
    window.history.pushState(
      null,
      "",
      texto || filtro ? "?" + consulta : window.location.pathname,
    );
  }

  function limpiar() {
    window.history.pushState(null, "", window.location.pathname);
  }

  return (
    <section aria-label="Héroes disponibles">
      <form
        key={parametros.toString()}
        className={estilos.filtros}
        onSubmit={aplicar}
      >
        <label>
          Nombre
          <input
            name="nombre"
            type="search"
            defaultValue={nombre}
            placeholder="Ej. Bruma"
          />
        </label>
        <label>
          Rol
          <select name="rol" defaultValue={rol}>
            <option value="">Todos los roles</option>
            {roles.map((opcion) => (
              <option key={opcion} value={opcion}>
                {opcion}
              </option>
            ))}
          </select>
        </label>
        <button type="submit">Aplicar filtros</button>
        <button
          type="button"
          onClick={(evento) => {
            evento.currentTarget.form?.reset();
            limpiar();
          }}
        >
          Limpiar filtros
        </button>
      </form>
      <p role="status">
        Resultados {visibles.length} de {heroes.length} · Equipo {ids.length}/4
      </p>
      {visibles.length === 0 ? (
        <p>
          {heroes.length
            ? "Sin héroes para estos filtros."
            : "Sin héroes disponibles."}
        </p>
      ) : (
        <div className={estilos.lista}>
          {actuales.map((heroe) => (
            <TarjetaHeroe
              key={heroe.id}
              heroe={heroe}
              seleccionada={ids.includes(heroe.id)}
            />
          ))}
        </div>
      )}
      {paginas > 1 && (
        <nav aria-label="Páginas del catálogo" className={estilos.filtros}>
          <button
            type="button"
            disabled={pagina === 1}
            onClick={() => ir(pagina - 1)}
          >
            Anterior
          </button>
          <span aria-live="polite">
            Página {pagina} de {paginas}
          </span>
          <button
            type="button"
            disabled={pagina === paginas}
            onClick={() => ir(pagina + 1)}
          >
            Siguiente
          </button>
        </nav>
      )}
    </section>
  );
}