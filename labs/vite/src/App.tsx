import { useState, useEffect } from "react";
import { useCatalogo } from "./useCatalogo";
import type { Heroe } from "../../../packages/dominio/tipos";
import { TarjetaHeroe } from "@/TarjetaHeroe";
import { filtrarHeroes } from "@dominio/filtrar";
import { resumirEquipo } from "../../../packages/dominio/resumir";
import { sumarCreditos } from "../../../packages/dominio/reclutar";
import { useEquipo } from "./EquipoContext";
import { serializarFiltros } from "../../../packages/dominio/filtros";
import { EstadoCatalogo } from "./EstadoCatalogo";
import { PotenciaEquipo } from "./PotenciaEquipo";
export function App() {
  const [visible, setVisible] = useState(true);

  return (
    <>
      <button onClick={() => setVisible(!visible)}>
        {visible ? "Ocultar catálogo" : "Mostrar catálogo"}
      </button>

      {visible && <Catalogo />}
    </>
  );
}

function Catalogo() {
  const [busqueda, setBusqueda] = useState(
    () => new URLSearchParams(window.location.search).get("nombre") ?? "",
  );
  const [vistaLista, setVistaLista] = useState(false);

  const [rol, setRol] = useState(
    () => new URLSearchParams(window.location.search).get("rol") ?? "",
  );
  const [seleccionado, setSeleccionado] = useState<Heroe | null>(null);
  const { ids, dispatch } = useEquipo();
  const [etiqueta, setEtiqueta] = useState("");
  useEffect(() => {
    const filtros = serializarFiltros(busqueda, rol);
    const url = new URL(window.location.href);
    const parametros = new URLSearchParams(filtros);

    parametros.forEach((valor, clave) => {
      url.searchParams.set(clave, valor);
    });

    window.history.replaceState(window.history.state, "", url);
  }, [busqueda, rol]);
  const base =
    import.meta.env.VITE_API_URL ||
    "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v1";

  const { carga, reintentar } = useCatalogo(`${base}/catalogo`);
  const heroes = carga.estado === "listo" ? carga.datos : [];

  const equipo = ids
    .map((id) => heroes.find((heroe) => heroe.id === id))
    .filter((heroe): heroe is Heroe => heroe !== undefined);

  const heroesVisibles = filtrarHeroes(heroes, busqueda).filter(
    (heroe) => rol === "" || heroe.rol === rol,
  );

  const rolesDisponibles = [...new Set(heroes.map((heroe) => heroe.rol))];
  function manejarReclutamiento(heroe: Heroe) {
    if (ids.includes(heroe.id) || ids.length >= 4) return;

    dispatch({ tipo: "añadir", id: heroe.id });
    setSeleccionado(heroe);
  }

  function eliminarHeroe(id: number) {
    dispatch({ tipo: "retirar", id });

    if (seleccionado?.id === id) {
      setSeleccionado(null);
    }
  }

  function vaciarEquipo() {
    dispatch({ tipo: "vaciar" });
    setSeleccionado(null);
  }

  const resumen = resumirEquipo(equipo);
  const costeTotal = sumarCreditos(...equipo.map((heroe) => heroe.coste));

  async function mostrarMision() {
    try {
      const { etiquetaMision } =
        await import("../../../packages/dominio/etiqueta");

      const { nombre, presupuesto } = etiquetaMision();

      setEtiqueta(`${nombre} / ${presupuesto} créditos`);
    } catch {
      setEtiqueta("Error al cargar la misión");
    }
  }
  function seleccionarHeroe(id: number) {
    const heroe = heroes.find((heroe) => heroe.id === id);

    if (heroe) {
      setSeleccionado(heroe);
    }
  }

  return (
    <main>
      <header>
        <p>RETO 04 / MI LABORATORIO</p>
        <h1>NEXO · Central de héroes</h1>
        <p>Tu central empieza aquí. Completa cada paso y mira cómo crece.</p>
      </header>
      <button onClick={reintentar}>Recargar catálogo</button>
      <section>
        <button onClick={mostrarMision}>Ver misión</button>

        {etiqueta && <p role="status">{etiqueta}</p>}
      </section>
      <section>
        <h2>Mi equipo ({ids.length}/4)</h2>

        <button onClick={vaciarEquipo} disabled={ids.length === 0}>
          Vaciar equipo
        </button>

        <p>Coste total: {costeTotal} créditos</p>
        <PotenciaEquipo equipo={equipo} />
        <p>Roles: {resumen.roles.join(", ") || "Sin roles"}</p>

        {equipo.map((heroe) => (
          <div key={heroe.id}>
            <span>{heroe.nombre} </span>
            <button onClick={() => eliminarHeroe(heroe.id)}>Eliminar</button>
          </div>
        ))}
      </section>
      {carga.estado !== "listo" ? (
        <EstadoCatalogo
          estado={carga.estado}
          heroes={[]}
          error={carga.estado === "error" ? carga.mensaje : undefined}
          onReintentar={reintentar}
          onSeleccionar={seleccionarHeroe}
        />
      ) : (
        <>
          <form
            onSubmit={(evento) => {
              evento.preventDefault();

              const datos = new FormData(evento.currentTarget);

              const nombre = String(datos.get("nombre") ?? "");
              const rolElegido = String(datos.get("rol") ?? "");

              setBusqueda(nombre.trim());
              setRol(rolElegido);
            }}
          >
            <label>
              Buscar héroe por nombre
              <input
                type="search"
                name="nombre"
                value={busqueda}
                onChange={(evento) => setBusqueda(evento.target.value)}
                placeholder="Ej. Bruma"
              />
            </label>

            <label>
              Filtrar por rol
              <select
                name="rol"
                value={rol}
                onChange={(evento) => setRol(evento.target.value)}
              >
                <option value="">Todos los roles</option>

                {rolesDisponibles.map((rolDisponible) => (
                  <option key={rolDisponible} value={rolDisponible}>
                    {rolDisponible}
                  </option>
                ))}
              </select>
            </label>

            <button type="submit">Aplicar filtros</button>

            <button
              type="button"
              onClick={() => {
                setBusqueda("");
                setRol("");
              }}
            >
              Limpiar filtros
            </button>
          </form>

          <h2>
            {heroesVisibles.length}{" "}
            {heroesVisibles.length === 1
              ? "héroe disponible"
              : "héroes disponibles"}
          </h2>
          <p role="status">
            {seleccionado
              ? `Héroe seleccionado: ${seleccionado.nombre}`
              : "Elige un héroe del catálogo."}
          </p>

          <button type="button" onClick={() => setVistaLista(!vistaLista)}>
            {vistaLista ? "Ver tarjetas" : "Ver lista"}
          </button>

          {vistaLista || heroesVisibles.length === 0 ? (
            <EstadoCatalogo
              estado="listo"
              heroes={heroesVisibles}
              onReintentar={reintentar}
              onSeleccionar={seleccionarHeroe}
            />
          ) : (
            <div className="catalogo">
              {heroesVisibles.map((heroe) => (
                <TarjetaHeroe
                  key={heroe.id}
                  heroe={heroe}
                  onReclutar={manejarReclutamiento}
                />
              ))}
            </div>
          )}
        </>
      )}
    </main>
  );
}
