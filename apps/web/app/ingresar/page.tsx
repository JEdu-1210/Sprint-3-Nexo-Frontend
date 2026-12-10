"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useSesion } from "../../context/sesion";
import { iniciarSesion, registrarUsuario } from "../../lib/autenticacion";
import css from "../../components/Acceso.module.css";
import { useRouter } from "next/navigation";
export default function Ingresar() {
    const router = useRouter();
  const { sesion, guardarSesion, verificar, ocupado, aviso } = useSesion();
  const [registro, setRegistro] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (cargando) return;
    const form = e.currentTarget;
    const datos = new FormData(form);
    const credenciales = {
      usuario: String(datos.get("usuario") ?? "").trim(),
      clave: String(datos.get("clave") ?? ""),
    };
    if (!credenciales.usuario || !credenciales.clave) {
      setError("Completa ambos campos.");
      return;
    }
    setCargando(true);
    setError("");
    try {
      const resultado = await (registro ? registrarUsuario : iniciarSesion)(
        credenciales,
      );
      form.reset();
      setRegistro(false);
      guardarSesion(resultado);
      const volver = new URLSearchParams(window.location.search).get("volver");

      if (volver === "coordinacion") {
        router.replace("/coordinacion");
      }
    } catch (e) {
      setError(
        e instanceof Error
          ? "status" in e
            ? `HTTP ${e.status} · ${e.message}`
            : e instanceof TypeError
              ? "Error de conexión. Vuelve a intentarlo."
              : e.message
          : "No se pudo completar la solicitud.",
      );
    } finally {
      setCargando(false);
    }
  }
  return (
    <main className="pagina">
      <section className={css.acceso}>
        <p className="kicker">NEXO · Acceso</p>
        <h1>{sesion ? "Mi sesión" : registro ? "Crear cuenta" : "Ingresar"}</h1>
        <p role="status">{cargando ? "Enviando…" : aviso}</p>
        {sesion ? (
          <>
            <p>
              {sesion.usuario.usuario} · {sesion.usuario.rol}
            </p>
            <button type="button" disabled={ocupado} onClick={verificar}>
              Verificar sesión
            </button>
            <Link href="/equipos">Mis equipos →</Link>
          </>
        ) : (
          <>
            <form onSubmit={enviar}>
              <label>
                Alias
                <input
                  name="usuario"
                  required
                  autoComplete="username"
                  disabled={cargando}
                />
              </label>
              <label>
                Clave
                <input
                  name="clave"
                  type="password"
                  autoComplete={registro ? "new-password" : "current-password"}
                  required
                  disabled={cargando}
                />
              </label>
              {error && <p role="alert">{error}</p>}
              <button type="submit" disabled={cargando}>
                {registro ? "Registrarme" : "Ingresar"}
              </button>
            </form>
            <button
              type="button"
              className={css.cambio}
              disabled={cargando}
              onClick={() => {
                setRegistro(!registro);
                setError("");
              }}
            >
              {registro ? "Ya tengo cuenta" : "Crear cuenta"}
            </button>
            <p>Al recargar la página tendrás que volver a ingresar.</p>
          </>
        )}
      </section>
    </main>
  );
}
