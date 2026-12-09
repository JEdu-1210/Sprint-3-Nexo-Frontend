import { createContext, useContext, useReducer } from "react";
import type { ReactNode, Dispatch } from "react";
import {
  equipoReducer,
  type Accion,
} from "../../../packages/dominio/equipoReducer";

type EquipoContextType = {
  ids: number[];
  dispatch: Dispatch<Accion>;
};

const EquipoContext = createContext<EquipoContextType | null>(null);

export function EquipoProvider({ children }: { children: ReactNode }) {
  const [ids, dispatch] = useReducer(equipoReducer, []);

  return (
    <EquipoContext.Provider value={{ ids, dispatch }}>
      {children}
    </EquipoContext.Provider>
  );
}

export function useEquipo() {
  const contexto = useContext(EquipoContext);

  if (!contexto) {
    throw new Error("useEquipo requiere EquipoProvider");
  }

  return contexto;
}
