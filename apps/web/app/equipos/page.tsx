"use client";
import { asignarEquipo } from "../../lib/consultas";
import Link from "next/link";
import { useState, useEffect, type FormEvent } from "react";
import { useSesion } from "../../context/sesion";
import { useEquipo } from "../../context/equipo";
import {
  listarEquipos,
  obtenerEquipo,
  crearEquipo,
  reemplazarEquipo,
  actualizarEquipo,
  eliminarEquipo,
  listarAsignaciones,
  obtenerAsignacion,
  crearAsignacion,
  reemplazarAsignacion,
  actualizarAsignacion,
  eliminarAsignacion,
  type Equipo,
  type Asignacion,
} from "../../lib/operaciones";
import css from "./Equipos.module.css";

export default function Equipos() {
  const { sesion } = useSesion();
  return (
    <main className={`pagina ${css.pagina}`}>
      <h1>Mis equipos</h1>
      {sesion ? (
        <Gestion key={sesion.usuario.id} token={sesion.token} />
      ) : (
        <p>
          <Link href="/ingresar">Inicia sesión</Link> para consultar y guardar
          tus equipos y asignaciones.
        </p>
      )}
    </main>
  );
}

async function consultar(token: string) {
  return Promise.all([listarEquipos(token), listarAsignaciones(token)]);
}

function Gestion({ token }: { token: string }) {
  const { ids } = useEquipo();
  const [listas, setListas] = useState<[Equipo[], Asignacion[]] | null>(null);
  const [ocupado, setOcupado] = useState(true);
  const [error, setError] = useState("");
  const [aviso, setAviso] = useState("");
  const [equipo, setEquipo] = useState<Equipo | null>(null);
  const [asignacion, setAsignacion] = useState<Asignacion | null>(null);
  const [nombre, setNombre] = useState("");
  const [miembros, setMiembros] = useState("");
  const [equipoId, setEquipoId] = useState("");
  const [misionId, setMisionId] = useState("");
  const [equipos, asignaciones] = listas ?? [[], []];

  useEffect(() => {
    let activo = true;
    consultar(token)
      .then((datos) => {
        if (activo) setListas(datos);
      })
      .catch((e) => {
        if (activo) setError(mensaje(e));
      })
      .finally(() => {
        if (activo) setOcupado(false);
      });
    return () => {
      activo = false;
    };
  }, [token]);

  function mensaje(e: unknown) {
    if (!(e instanceof Error)) return "No se pudo conectar con la API.";
    return ("status" in e ? `HTTP ${e.status} · ` : "") + e.message;
  }
  async function ejecutar(
    accion: () => Promise<void>,
    confirmacion = "",
    refrescar = false,
  ) {
    setOcupado(true);
    setError("");
    setAviso("");
    try {
      await accion();
      setAviso(confirmacion);
      if (refrescar) {
        try {
          setListas(await consultar(token));
        } catch (e) {
          setListas(null);
          setError(
            "Cambio confirmado. Vuelve a consultar la lista. " + mensaje(e),
          );
        }
      }
    } catch (e) {
      setError(mensaje(e));
    } finally {
      setOcupado(false);
    }
  }
  function editar(e: Equipo | null) {
    setEquipo(e);
    setNombre(e?.nombre ?? "");
    setMiembros(e?.integrantes.join(", ") ?? "");
  }
  function elegir(a: Asignacion | null) {
    setAsignacion(a);
    setEquipoId(a ? String(a.equipoId) : "");
    setMisionId(a ? String(a.misionId) : "");
  }
  function guardar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const parcial = new FormData(e.currentTarget).get("modo") === "nombre";
    void ejecutar(
      async () => {
        const texto = nombre.trim();
        if (texto.length < 3 || texto.length > 60)
          throw Error("El nombre debe tener de 3 a 60 caracteres.");
        if (equipo && parcial) {
          await actualizarEquipo(token, equipo.id, { nombre: texto });
        } else {
          const integrantes = miembros.split(",").map((x) => Number(x.trim()));
          if (
            integrantes.length < 2 ||
            integrantes.length > 4 ||
            new Set(integrantes).size !== integrantes.length ||
            integrantes.some((x) => !Number.isSafeInteger(x) || x < 1)
          )
            throw Error(
              "Indica entre 2 y 4 IDs distintos separados por comas.",
            );
          const datos = { nombre: texto, integrantes };
          if (equipo) await reemplazarEquipo(token, equipo.id, datos);
          else await crearEquipo(token, datos);
        }
        editar(null);
      },
      equipo ? "Cambios guardados." : "Equipo guardado.",
      true,
    );
  }
  function asignar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const usarRest =
      e.nativeEvent instanceof SubmitEvent &&
      e.nativeEvent.submitter?.getAttribute("value") === "rest";
    const datos = { equipoId: Number(equipoId), misionId: Number(misionId) };
    void ejecutar(
      async () => {
        if (
          !datos.equipoId ||
          !Number.isSafeInteger(datos.misionId) ||
          datos.misionId < 1
        )
          throw Error("Selecciona un equipo y una misión válida.");
        if (!asignacion) {
          if (usarRest) await crearAsignacion(token, datos);
          else await asignarEquipo(token, datos);
        } else if (asignacion.equipoId === datos.equipoId)
          await actualizarAsignacion(token, asignacion.id, {
            misionId: datos.misionId,
          });
        else await reemplazarAsignacion(token, asignacion.id, datos);
        elegir(null);
      },
      asignacion ? "Asignación actualizada." : "Asignación creada.",
      true,
    );
  }
  return (
    <>
      <p role="status">{ocupado ? "Consultando la API…" : aviso}</p>
      {error && (
        <div role="alert">
          {error}{" "}
          <button
            disabled={ocupado}
            onClick={() =>
              ejecutar(async () => setListas(await consultar(token)))
            }
          >
            Reintentar consulta
          </button>
        </div>
      )}
      {listas && (
        <fieldset disabled={ocupado} className={css.contenido}>
          <legend>Equipos y asignaciones de tu cuenta</legend>
          <section>
            <h2>Equipos</h2>
            {!equipos.length && <p>Aún no tienes equipos.</p>}
            {equipos.map((item) => (
              <article key={item.id}>
                <strong>{item.nombre}</strong> · {item.coste} créditos ·
                Potencia {item.potencia}
                <p>Héroes: {item.integrantes.join(", ")}</p>
                <button
                  onClick={() =>
                    ejecutar(async () =>
                      editar(await obtenerEquipo(token, item.id)),
                    )
                  }
                >
                  Editar
                </button>
                <button
                  onClick={() => {
                    if (
                      window.confirm("¿Eliminar el equipo " + item.nombre + "?")
                    )
                      void ejecutar(
                        async () => {
                          await eliminarEquipo(token, item.id);
                          if (equipo?.id === item.id) editar(null);
                          if (Number(equipoId) === item.id) elegir(null);
                        },
                        "Equipo eliminado.",
                        true,
                      );
                  }}
                >
                  Eliminar
                </button>
              </article>
            ))}
            <form onSubmit={guardar}>
              <h3>{equipo ? "Editar equipo" : "Crear equipo"}</h3>
              {equipo && <p>Roles: {equipo.roles.join(", ")}</p>}
              <label>
                Nombre del equipo
                <input
                  required
                  minLength={3}
                  maxLength={60}
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                />
              </label>
              <label>
                IDs de héroes separados por comas
                <input
                  placeholder="1, 2, 3"
                  value={miembros}
                  onChange={(e) => setMiembros(e.target.value)}
                />
              </label>
              <button
                type="button"
                disabled={!ids.length}
                onClick={() => setMiembros(ids.join(", "))}
              >
                Usar selección del catálogo
              </button>
              {equipo && (
                <label>
                  Campos a guardar
                  <select name="modo" defaultValue="todos">
                    <option value="todos">Nombre e integrantes</option>
                    <option value="nombre">Solo nombre</option>
                  </select>
                </label>
              )}
              <button type="submit">
                {equipo ? "Guardar cambios" : "Guardar equipo"}
              </button>
              {equipo && (
                <button type="button" onClick={() => editar(null)}>
                  Cancelar
                </button>
              )}
            </form>
          </section>
          <section>
            <h2>Asignaciones</h2>
            {!asignaciones.length && <p>Aún no tienes asignaciones.</p>}
            {asignaciones.map((a) => (
              <article key={a.id}>
                <p>
                  {equipos.find((x) => x.id === a.equipoId)?.nombre ??
                    a.equipoId}{" "}
                  · Misión {a.misionId}
                </p>
                <button
                  onClick={() =>
                    ejecutar(async () =>
                      elegir(await obtenerAsignacion(token, a.id)),
                    )
                  }
                >
                  Editar asignación
                </button>
                <button
                  onClick={() => {
                    if (window.confirm("¿Eliminar esta asignación?"))
                      void ejecutar(
                        async () => {
                          await eliminarAsignacion(token, a.id);
                          if (asignacion?.id === a.id) elegir(null);
                        },
                        "Asignación eliminada.",
                        true,
                      );
                  }}
                >
                  Eliminar asignación
                </button>
              </article>
            ))}
            {equipos.length > 0 && (
              <form onSubmit={asignar}>
                <h3>{asignacion ? "Editar asignación" : "Asignar equipo"}</h3>
                <label>
                  Equipo
                  <select
                    required
                    value={equipoId}
                    onChange={(e) => setEquipoId(e.target.value)}
                  >
                    <option value="">Selecciona un equipo</option>
                    {equipos.map((x) => (
                      <option key={x.id} value={x.id}>
                        {x.nombre}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  ID de misión
                  <input
                    type="number"
                    min={1}
                    required
                    value={misionId}
                    onChange={(e) => setMisionId(e.target.value)}
                  />
                </label>
                <button type="submit">
                  {asignacion ? "Guardar asignación" : "Asignar"}
                </button>
                {!asignacion && (
                  <button type="submit" value="rest">
                    Crear asignación por REST
                  </button>
                )}
                {asignacion && (
                  <button type="button" onClick={() => elegir(null)}>
                    Cancelar
                  </button>
                )}
              </form>
            )}
          </section>
        </fieldset>
      )}
    </>
  );
}