import React from "react";
import ReactDOM from "react-dom/client";
import { App } from "./App";
import "./style.css";
import { EquipoProvider } from "./EquipoContext";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <EquipoProvider>
    <App />
  </EquipoProvider>,
);
