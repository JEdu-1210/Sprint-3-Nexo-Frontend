import { FiltrosCatalogo } from "../../components/FiltrosCatalogo";
import { Pendiente } from "../../components/Pendiente";
import { EnlaceHeroe } from "../../components/EnlaceHeroe";

export default function Catalogo() {
  const heroes = [
    { id: 1, nombre: "Voltaria" },
    { id: 2, nombre: "Órbita" },
    { id: 3, nombre: "Cobalto" },
    { id: 4, nombre: "Bruma" },
  ];

  return (
    <main className="pagina">
      <p className="kicker">Arsenal de héroes</p>
      <h1>Catálogo</h1>

      <FiltrosCatalogo />

      <section>
        <h2>Héroes disponibles</h2>

        <ul>
          {heroes.map((heroe) => (
            <li key={heroe.id}>
              <EnlaceHeroe heroe={heroe} />
            </li>
          ))}
        </ul>
      </section>

      <Pendiente pasos={[16, 17, 25]} titulo="Lista de héroes">
        Cargar los héroes desde la API y mostrar sus tarjetas.
      </Pendiente>
    </main>
  );
}