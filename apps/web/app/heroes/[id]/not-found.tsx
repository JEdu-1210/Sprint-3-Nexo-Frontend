import Link from "next/link";

export default function HeroeNoEncontrado() {
  return (
    <main className="pagina">
      <p className="kicker">Error 404</p>

      <h1>Héroe no encontrado</h1>

      <p>El identificador del héroe no es válido o no existe.</p>

      <Link href="/catalogo">
        ← Volver al catálogo
      </Link>
    </main>
  );
}