"use client";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useRef,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { observar401 } from "../lib/privada";
import {
  cerrarSesion,
  obtenerUsuarioActual,
  type Sesion,
} from "../lib/autenticacion";
export type { Sesion, Usuario } from "../lib/autenticacion";

type ValorSesion = {
  sesion: Sesion | null;
  guardarSesion: (s: Sesion) => void;
  limpiarSesion: () => void;
  salir: () => Promise<void>;
  verificar: () => Promise<void>;
  ocupado: boolean;
  aviso: string;
  error: string;
};
const SesionContext = createContext<ValorSesion | null>(null);
export function SesionProveedor({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [sesion, setSesion] = useState<Sesion | null>(null);
  const actual = useRef<Sesion | null>(null);
  const [ocupado, setOcupado] = useState(false);
  const [aviso, setAviso] = useState("");
  const [error, setError] = useState("");
  function guardarSesion(s: Sesion) {
    actual.current = s;
    setSesion(s);
    setAviso("");
    setError("");
    setOcupado(false);
  }
  function limpiarSesion() {
    actual.current = null;
    setSesion(null);
    setOcupado(false);
    setError("");
    setAviso("");
  }
  useEffect(
    () =>
      observar401((token) => {
        if (actual.current?.token !== token) return;
        limpiarSesion();
        setAviso("La sesión ya no es válida. Ingresa de nuevo.");
        router.replace("/ingresar");
      }),
    [router],
  );
  async function operar(salir: boolean) {
    const previa = actual.current;
    if (!previa || ocupado) return;
    setOcupado(true);
    setError("");
    setAviso("");
    try {
      if (salir) {
        await cerrarSesion(previa.token);
        if (actual.current !== previa) return;
        limpiarSesion();
        setAviso("Sesión cerrada.");
        router.replace("/ingresar");
      } else {
        const usuario = await obtenerUsuarioActual(previa.token);
        if (actual.current !== previa) return;
        guardarSesion({ ...previa, usuario });
        setAviso("Sesión verificada.");
      }
    } catch (e) {
      if (actual.current !== previa) return;
      const detalle = e instanceof Error ? e.message : "Error de conexión";
      setError(
        (salir
          ? "No se confirmó el cierre. Pulsa Salir para reintentar. "
          : "No se pudo verificar la sesión. ") + detalle,
      );
    } finally {
      if (actual.current === previa) setOcupado(false);
    }
  }
  return (
    <SesionContext.Provider
      value={{
        sesion,
        guardarSesion,
        limpiarSesion,
        salir: () => operar(true),
        verificar: () => operar(false),
        ocupado,
        aviso,
        error,
      }}
    >
      {children}
    </SesionContext.Provider>
  );
}
export function useSesion() {
  const valor = useContext(SesionContext);
  if (!valor) throw new Error("Falta SesionProveedor");
  return valor;
}
