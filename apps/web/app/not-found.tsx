import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <h1>404</h1>
      <p>Página no encontrada.</p>
      <Link href="/catalogo">Volver al catálogo</Link>
    </main>
  );
}