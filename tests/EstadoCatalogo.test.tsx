// @vitest-environment jsdom

import React from "react";
import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { EstadoCatalogo } from "../labs/vite/src/EstadoCatalogo";

afterEach(cleanup);

describe("EstadoCatalogo", () => {
  it("muestra el estado de carga", () => {
    render(
      <EstadoCatalogo
        estado="cargando"
        heroes={[]}
        onReintentar={vi.fn()}
        onSeleccionar={vi.fn()}
      />,
    );

    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  it("muestra un error y permite reintentar", () => {
    const reintentar = vi.fn();

    render(
      <EstadoCatalogo
        estado="error"
        heroes={[]}
        error="Error de conexión"
        onReintentar={reintentar}
        onSeleccionar={vi.fn()}
      />,
    );

    expect(screen.getByRole("alert")).toHaveTextContent("Error de conexión");

    fireEvent.click(screen.getByRole("button", { name: /reintentar/i }));

    expect(reintentar).toHaveBeenCalledTimes(1);
  });

  it("muestra un catálogo vacío", () => {
    render(
      <EstadoCatalogo
        estado="listo"
        heroes={[]}
        onReintentar={vi.fn()}
        onSeleccionar={vi.fn()}
      />,
    );

    expect(screen.getByText(/sin héroes/i)).toBeInTheDocument();
  });

  it("permite seleccionar un héroe por su ID", () => {
    const seleccionar = vi.fn();

    render(
      <EstadoCatalogo
        estado="listo"
        heroes={[{ id: 2, nombre: "Órbita" }]}
        onReintentar={vi.fn()}
        onSeleccionar={seleccionar}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Órbita" }));

    expect(seleccionar).toHaveBeenCalledWith(2);
  });
});
