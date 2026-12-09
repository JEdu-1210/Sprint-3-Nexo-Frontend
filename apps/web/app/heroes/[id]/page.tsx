import Link from "next/link";
import { notFound } from "next/navigation";
import { Pendiente } from "../../../components/Pendiente";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function ExpedienteHeroe({ params }: Props) {
  const { id } = await params;
  const idHeroe = Number(id);

  if (!/^\d+$/.test(id) || !Number.isSafeInteger(idHeroe) || idHeroe <= 0) {
    notFound();
  }

  return (
    <main className="pagina">
      <Link href="/catalogo">← Volver al catálogo</Link>

      <h1>Expediente {idHeroe}</h1>

      <Pendiente pasos={[17, 5]} titulo="Datos del héroe">
        Consultar obtenerHeroe y mostrar retrato, rol, coste
        y estadísticas del héroe.
      </Pendiente>
    </main>
  );
}