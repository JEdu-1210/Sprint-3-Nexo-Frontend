import {
  createContext,
  Profiler,
  useContext,
  useState,
  type ProfilerOnRenderCallback,
} from "react";
import { computed, signal } from "@preact/signals-core";
import { useSignals } from "@preact/signals-react/runtime";
import { crearPresupuesto } from "./presupuesto";
import "./App.css";

const heroes = [
  { nombre: "Órbita", coste: 25, fuerza: 58, inteligencia: 67, velocidad: 59 },
  { nombre: "Nova", coste: 30, fuerza: 60, inteligencia: 80, velocidad: 70 },
  { nombre: "Bruma", coste: 39, fuerza: 84, inteligencia: 51, velocidad: 97 },
];

type Heroe = (typeof heroes)[number];

const presupuesto = crearPresupuesto(100);
const equipoSignals = signal<Heroe[]>([]);
const potenciaSignals = computed(() =>
  Math.round(
    equipoSignals.value.reduce(
      (total, heroe) =>
        total + heroe.fuerza + heroe.inteligencia + heroe.velocidad,
      0,
    ) / 3,
  ),
);

const ContextoEquipo = createContext<Heroe[]>([]);

function ResumenSignals() {
  useSignals();

  return (
    <section className="panel">
      <h2>Signals</h2>
      <p>Disponible: {presupuesto.disponible.value} créditos</p>
      <p>Potencia: {potenciaSignals.value}</p>
    </section>
  );
}

function ResumenReact() {
  const equipo = useContext(ContextoEquipo);
  const disponible =
    100 - equipo.reduce((total, heroe) => total + heroe.coste, 0);
  const potencia = Math.round(
    equipo.reduce(
      (total, heroe) =>
        total + heroe.fuerza + heroe.inteligencia + heroe.velocidad,
      0,
    ) / 3,
  );

  return (
    <section className="panel">
      <h2>React Context</h2>
      <p>Disponible: {disponible} créditos</p>
      <p>Potencia: {potencia}</p>
    </section>
  );
}

function ContadorActualizaciones({ id }: { id: string }) {
  const [cantidad, setCantidad] = useState(0);

  const contar: ProfilerOnRenderCallback = (_id, fase) => {
    if (fase === "update") {
      setCantidad((anterior) => anterior + 1);
    }
  };

  return (
    <div>
      <Profiler id={id} onRender={contar}>
        {id === "Signals" ? <ResumenSignals /> : <ResumenReact />}
      </Profiler>
      <small>Actualizaciones: {cantidad}</small>
    </div>
  );
}

export default function App() {
  const [equipoReact, setEquipoReact] = useState<Heroe[]>([]);
  const [seleccionados, setSeleccionados] = useState<Heroe[]>([]);

  function alternar(heroe: Heroe) {
    const yaSeleccionado = seleccionados.some(
      (item) => item.nombre === heroe.nombre,
    );

    const nuevos = yaSeleccionado
      ? seleccionados.filter((item) => item.nombre !== heroe.nombre)
      : [...seleccionados, heroe];

    setSeleccionados(nuevos);
    setEquipoReact(nuevos);

    if (yaSeleccionado) {
      const indice = seleccionados.findIndex(
        (item) => item.nombre === heroe.nombre,
      );
      presupuesto.retirar(indice);
            // eslint-disable-next-line react-hooks/immutability -- Preact signals se actualizan mediante .value
      equipoSignals.value = equipoSignals.value.filter(
        (item) => item.nombre !== heroe.nombre,
      );
    } 
    
    else {
      presupuesto.añadir(heroe.coste);
            // eslint-disable-next-line react-hooks/immutability -- Preact signals se actualizan mediante .value
      equipoSignals.value = [...equipoSignals.value, heroe];
    }
  }

  return (
    <main>
      <p className="kicker">NEXO · Laboratorio 23</p>
      <h1>Presupuesto del equipo</h1>
      <p>Límite de 100 créditos. Recluta y retira héroes para comparar.</p>

      <div className="botones">
        {heroes.map((heroe) => (
          <button key={heroe.nombre} onClick={() => alternar(heroe)}>
            {seleccionados.some((item) => item.nombre === heroe.nombre)
              ? "Retirar"
              : "Reclutar"}{" "}
            {heroe.nombre} · {heroe.coste}
          </button>
        ))}
      </div>

      <div className="columnas">
        <ContadorActualizaciones id="Signals" />
        <ContextoEquipo.Provider value={equipoReact}>
          <ContadorActualizaciones id="React Context" />
        </ContextoEquipo.Provider>
      </div>
    </main>
  );
}