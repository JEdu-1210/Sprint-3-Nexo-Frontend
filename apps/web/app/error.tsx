"use client";
import { useTransition } from "react";
import { useRouter } from "next/navigation";
export default function ErrorPagina({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();
  const [cargando, iniciar] = useTransition();
  return (
    <main className="pagina">
      <h1>No se pudo cargar la página</h1>
      <p role="alert">Comprueba tu conexión y vuelve a intentarlo.</p>
      <button
        type="button"
        disabled={cargando}
        onClick={() =>
          iniciar(() => {
            router.refresh();
            reset();
          })
        }
      >
        {cargando ? "Cargando…" : "Reintentar"}
      </button>
    </main>
  );
}