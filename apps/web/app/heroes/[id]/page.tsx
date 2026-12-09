import Link from "next/link";
import { notFound } from "next/navigation";
import { esquemaCatalogo } from "../../../../../packages/dominio/estado";
import { TarjetaHeroe } from "../../../components/TarjetaHeroe";
import { obtenerHeroe } from "../../../lib/servicios";

export default async function ExpedienteHeroe({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const numero = Number(id);
  if (!/^\d+$/.test(id) || !Number.isSafeInteger(numero) || numero < 1)
    notFound();
  let datos: unknown;
  try {
    datos = await obtenerHeroe(numero);
  } catch (error) {
    if (error instanceof Error && "status" in error && error.status === 404)
      notFound();
    throw error;
  }
  const heroe = esquemaCatalogo.shape.heroes.element.parse(datos);
  return (
    <main className="pagina">
      <Link href="/catalogo">← Volver al catálogo</Link>
      <h1>Expediente de {heroe.nombre}</h1>
      <TarjetaHeroe heroe={heroe} />
    </main>
  );
}