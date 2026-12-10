"use client";

import Link from "next/link";
import { useId, useRef } from "react";
import estilos from "./BriefingMision.module.css";

type Mision = {
  id: number;
  nombre: string;
  descripcion?: string;
  riesgo?: string;
  presupuesto: number;
  objetivo: number;
  rolesRequeridos: string[];
};

export function BriefingMision({
  mision,
  className,
}: {
  mision: Mision;
  className?: string;
}) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const disparador = useRef<HTMLButtonElement>(null);
  const tituloId = useId();

  return (
    <>
      <button
        ref={disparador}
        className={`${estilos.abrir} ${className ?? ""}`}
        type="button"
        aria-label={`Ver briefing y requisitos de ${mision.nombre}`}
        aria-haspopup="dialog"
        onClick={() => dialogo.current?.showModal()}
      >
        Ver briefing y requisitos <span aria-hidden="true">↗</span>
      </button>

      <dialog
        ref={dialogo}
        className={estilos.dialogo}
        aria-labelledby={tituloId}
        onClose={() => disparador.current?.focus()}
      >
        <header className={estilos.portada}>
          <button
            type="button"
            className={estilos.cerrar}
            onClick={() => dialogo.current?.close()}
          >
            Cerrar <span aria-hidden="true">×</span>
          </button>
          <p className="kicker">
            Expediente de misión / {String(mision.id).padStart(2, "0")}
          </p>
          <h2 id={tituloId}>{mision.nombre}</h2>
          {mision.riesgo && <p>Riesgo {mision.riesgo.toLocaleLowerCase("es")}</p>}
        </header>

        <div className={estilos.cuerpo}>
          <section className={estilos.objetivo}>
            <h3>Tu objetivo</h3>
            <div>
              <p className={estilos.descripcion}>
                {mision.descripcion || "Prepara un equipo para esta operación."}
              </p>
              <p>Reúne un equipo que cumpla las condiciones de la misión.</p>
            </div>
          </section>

          <section className={estilos.requisitos}>
            <h3>Condiciones para completar la misión</h3>
            <dl className={estilos.metricas}>
              <div>
                <dt>Integrantes</dt>
                <dd><strong>2–4</strong> héroes</dd>
                <dd>Sin repetir personajes</dd>
              </div>
              <div>
                <dt>Presupuesto máximo</dt>
                <dd><strong>{mision.presupuesto}</strong> créditos</dd>
                <dd>Suma del coste del equipo</dd>
              </div>
              <div>
                <dt>Potencia mínima</dt>
                <dd><strong>{mision.objetivo}</strong> puntos</dd>
                <dd>Potencia combinada</dd>
              </div>
            </dl>

            <div className={estilos.roles}>
              <h4>Roles obligatorios</h4>
              {mision.rolesRequeridos.length > 0 ? (
                <>
                  <ul>
                    {mision.rolesRequeridos.map((rol) => <li key={rol}>{rol}</li>)}
                  </ul>
                  <p>Incluye al menos un héroe de cada rol.</p>
                </>
              ) : (
                <p>Esta misión no exige roles específicos.</p>
              )}
            </div>

            <details className={estilos.ayuda}>
              <summary>¿Cómo se calcula la potencia?</summary>
              <p>Suma la fuerza, la inteligencia y la velocidad de todos los integrantes. Divide el total entre tres y redondea al entero más cercano.</p>
            </details>
          </section>
          <ol className={estilos.pasos}>
            <li>Elige de 2 a 4 héroes</li>
            <li>Ajusta coste y roles</li>
            <li>Valida tu formación</li>
          </ol>
        </div>

        <footer className={estilos.pie}>
          <p>Puedes cambiar los integrantes mientras preparas la misión.</p>
          <Link className="boton-primario" href={`/formacion/${mision.id}`}>
            Formar equipo para esta misión <span aria-hidden="true">↗</span>
          </Link>
        </footer>
      </dialog>
    </>
  );
}