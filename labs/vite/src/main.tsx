import React from "react";
import ReactDOM from "react-dom/client";
import { App } from "./App";
import "./style.css";
import { EquipoProvider } from "./EquipoContext";
import "../../../packages/estilos/primitivos.css";
import "../../../packages/estilos/escalas.css";
import "../../../packages/estilos/semanticos.css";
import "../../../packages/estilos/base.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <EquipoProvider>
    <App />
  </EquipoProvider>,
);
