"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main>
      <h2>Algo salió mal</h2>
      <p role="alert">No se pudo cargar la información.</p>
      <button onClick={reset}>Reintentar</button>
    </main>
  );
}