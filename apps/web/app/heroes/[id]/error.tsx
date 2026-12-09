"use client";
export default function ErrorPagina({ reset }: { reset: () => void }) {
  return (
    <main className="pagina">
      <p role="alert">No se pudo cargar la información.</p>
      <button type="button" onClick={reset}>
        Reintentar
      </button>
    </main>
  );
}
