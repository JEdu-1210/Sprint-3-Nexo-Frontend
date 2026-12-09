"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSesion } from "../context/sesion";
import { useEquipo } from "../context/equipo";
import { Suspense, useEffect, useRef } from "react";
import css from "./Acceso.module.css";

function Navegacion() {
  const { sesion, ocupado, salir, error } = useSesion();
  const { despachar } = useEquipo();
  const anterior = useRef(false);
  const ruta = usePathname();
  useEffect(() => {
    if (anterior.current && !sesion) despachar({ tipo: "vaciar" });
    anterior.current = !!sesion;
  }, [sesion, despachar]);
  const enlaces = [
    ["/", "Campaña"],
    ["/catalogo", "Catálogo"],
    ["/equipos", "Mis equipos"],
  ];
  if (sesion?.usuario.rol === "coordinador")
    enlaces.push(["/coordinacion", "Coordinación"]);
  return (
    <header className={css.cabecera}>
      <nav aria-label="Principal">
        <Link href="/">
          <strong>NEXO</strong>
        </Link>
        {enlaces.map(([href, texto]) => (
          <Link
            key={href}
            href={href}
            aria-current={ruta === href ? "page" : undefined}
          >
            {texto}
          </Link>
        ))}
        {sesion ? (
          <>
            <Link href="/ingresar">
              {sesion.usuario.usuario} · {sesion.usuario.rol}
            </Link>
            <button type="button" disabled={ocupado} onClick={salir}>
              Salir
            </button>
          </>
        ) : (
          <Link href="/ingresar">Ingresar</Link>
        )}
      </nav>
      {ocupado && <p role="status">Consultando sesión…</p>}
      {error && <p role="alert">{error}</p>}
    </header>
  );
}
export function Cabecera() {
  return (
    <Suspense fallback={<header>NEXO</header>}>
      <Navegacion />
    </Suspense>
  );
}
export default Cabecera;