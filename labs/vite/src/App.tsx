import { useEffect, useState } from "react";
import type { Heroe } from "../../../packages/dominio/tipos";
import { TarjetaHeroe } from "./TarjetaHeroe";
import type { EstadoCarga } from "../../../packages/dominio/estado";
import { filtrarHeroes } from "../../../packages/dominio/filtrar";
import { resumirEquipo } from "../../../packages/dominio/resumir";
import { reclutar, sumarCreditos } from "../../../packages/dominio/reclutar";
import { cargarJSON } from "../../../packages/dominio/cargar";

export function App() {
  const [carga, setCarga] = useState<EstadoCarga<Heroe[]>>({
    estado: "cargando",
  });
  const [busqueda, setBusqueda] = useState("");
  const [intento, setIntento] = useState(0);
  const [seleccionado, setSeleccionado] = useState<Heroe | null>(null);
  const [equipo, setEquipo] = useState<Heroe[]>([]);
  const [etiqueta, setEtiqueta] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    const base =
      import.meta.env.VITE_API_URL ||
      "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v1";

    async function cargarCatalogo() {
      setCarga({ estado: "cargando" });

      try {
        const [json, { esObjeto, esquemaCatalogo }] = await Promise.all([
          cargarJSON<unknown>(`${base}/catalogo`, controller.signal),
          import("../../../packages/dominio/estado"),
        ]);

        if (!esObjeto(json) || !("heroes" in json)) {
          throw new Error(
            "El catálogo recibido debe contener la propiedad heroes.",
          );
        }

        const resultado = esquemaCatalogo.safeParse(json);

        if (!resultado.success) {
          const campo = resultado.error.issues[0]?.path.join(".");
          throw new Error(
            `Dato inválido en el catálogo: ${campo || "catálogo"}.`,
          );
        }

        if (!controller.signal.aborted) {
          setCarga({ estado: "listo", datos: resultado.data.heroes });
        }
      } catch (error: unknown) {
        if (controller.signal.aborted) return;

        setCarga({
          estado: "error",
          mensaje:
            error instanceof Error
              ? error.message
              : "Error al cargar el catálogo.",
        });
      }
    }

    void cargarCatalogo();
    return () => controller.abort();
  }, [intento]);

  const heroesVisibles =
    carga.estado === "listo" ? filtrarHeroes(carga.datos, busqueda) : [];
  function manejarReclutamiento(heroe: Heroe) {
    const nuevoEquipo = reclutar(equipo, heroe);

    if (nuevoEquipo === equipo) return;

    setEquipo(nuevoEquipo);
    setSeleccionado(heroe);
  }

  function eliminarHeroe(id: number) {
    setEquipo(equipo.filter((heroe) => heroe.id !== id));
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
      <button onClick={() => setIntento((n) => n + 1)}>
        Recargar catálogo
      </button>
      <section>
        <button onClick={mostrarMision}>Ver misión</button>

        {etiqueta && <p role="status">{etiqueta}</p>}
      </section>
      <section>
        <h2>Mi equipo ({equipo.length}/4)</h2>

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
          <button onClick={() => setIntento((n) => n + 1)}>Reintentar</button>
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
