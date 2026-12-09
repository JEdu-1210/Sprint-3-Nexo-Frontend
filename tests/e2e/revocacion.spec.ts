import { test, expect } from "@playwright/test";

test("el token deja de acceder a equipos después de Salir", async ({
  page,
  request,
}) => {
  const usuario = process.env.NEXO_ALIAS;
  const clave = process.env.NEXO_CLAVE;
  test.skip(!usuario || !clave, "Usa credenciales propias en el entorno local");
  await page.goto(
    new URL("/ingresar", process.env.NEXO_URL ?? "http://localhost:3000").href,
  );
  await page.getByLabel("Alias", { exact: true }).fill(usuario!);
  await page.getByLabel("Clave", { exact: true }).fill(clave!);
  const login = page.waitForResponse(
    (r) => r.url().endsWith("/auth/login") && r.request().method() === "POST",
  );
  await page.getByRole("button", { name: "Ingresar", exact: true }).click();
  const respuesta = await login;
  expect(respuesta.status()).toBe(200);
  const { token } = await respuesta.json();
  const url = respuesta.url().replace(/\/auth\/login$/, "/equipos");
  const headers = { Authorization: `Bearer ${token}` };
  expect((await request.get(url, { headers })).status()).toBe(200);
  const salida = page.waitForResponse(
    (r) => r.url().endsWith("/auth/logout") && r.request().method() === "POST",
  );
  await page.getByRole("button", { name: "Salir", exact: true }).click();
  expect((await salida).status()).toBe(204);
  expect((await request.get(url, { headers })).status()).toBe(401);
});
