import { useState } from "react";
import { useCatalogo } from "./useCatalogo";
import type { Heroe } from "../../../packages/dominio/tipos";
import { TarjetaHeroe } from "./TarjetaHeroe";
import { filtrarHeroes } from "../../../packages/dominio/filtrar";
import { resumirEquipo } from "../../../packages/dominio/resumir";
import { sumarCreditos } from "../../../packages/dominio/reclutar";
import { useEquipo } from "./EquipoContext";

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
  const [busqueda, setBusqueda] = useState("");
  const [seleccionado, setSeleccionado] = useState<Heroe | null>(null);
  const { ids, dispatch } = useEquipo();
  const [etiqueta, setEtiqueta] = useState("");
  const base =
    import.meta.env.VITE_API_URL ||
    "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v1";

  const { carga, reintentar } = useCatalogo(`${base}/catalogo`);
  const heroes = carga.estado === "listo" ? carga.datos : [];

  const equipo = ids
    .map((id) => heroes.find((heroe) => heroe.id === id))
    .filter((heroe): heroe is Heroe => heroe !== undefined);

  const heroesVisibles =
    carga.estado === "listo" ? filtrarHeroes(carga.datos, busqueda) : [];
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
        <p>Potencia: {resumen.potencia}</p>
        <p>Roles: {resumen.roles.join(", ") || "Sin roles"}</p>

        {equipo.map((heroe) => (
          <div key={heroe.id}>
            <span>{heroe.nombre} </span>
            <button onClick={() => eliminarHeroe(heroe.id)}>Eliminar</button>
          </div>
        ))}
      </section>
      {carga.estado === "cargando" ? (
        <p role="status">Buscando héroes…</p>
      ) : carga.estado === "error" ? (
        <div role="alert">
          <p>{carga.mensaje}</p>
          <button onClick={reintentar}>Reintentar</button>
        </div>
      ) : (
        <>
          <label>
            Buscar héroe por nombre
            <input
              type="search"
              value={busqueda}
              onChange={(evento) => setBusqueda(evento.target.value)}
              placeholder="Ej. Bruma"
            />
          </label>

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

          <div className="catalogo">
            {heroesVisibles.map((heroe) => (
              <TarjetaHeroe
                key={heroe.id}
                heroe={heroe}
                onReclutar={manejarReclutamiento}
              />
            ))}
          </div>
        </>
      )}
    </main>
  );
}
