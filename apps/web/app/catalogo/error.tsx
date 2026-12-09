"use client";

export default function ErrorCatalogo({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="pagina">
      <h1>Catálogo</h1>
      <p role="alert">No pudimos cargar los héroes. Vuelve a intentarlo.</p>
      <button type="button" onClick={reset}>
        Reintentar
      </button>
    </main>
  );
}