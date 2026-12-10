import { expect, test, type Page } from "@playwright/test";

// Ejemplo del catálogo para Tirso Vinos & Destilados (/demos/tirso): armar un pedido como lo haría un cliente
// y que el botón abra WhatsApp de Tirso con todo escrito. Corre en celular, tablet y PC.

// La tarjeta de un producto por su nombre exacto (otros productos lo pueden nombrar en el detalle).
const producto = (page: Page, nombre: string) =>
  page.locator(".prod").filter({ has: page.locator(".n").getByText(nombre, { exact: true }) });

test.beforeEach(async ({ page }) => {
  // Día fijo (10/12/2026, 11 h) para que las opciones de "¿Para cuándo?" sean siempre las mismas.
  await page.clock.setFixedTime(new Date("2026-12-10T11:00:00-03:00"));
  await page.goto("/demos/tirso");
});

test("Arma un pedido de regalo con envío y lo manda por WhatsApp a Tirso", async ({ page }) => {
  const caja = producto(page, "Estuche Jorge Rubio Privado x2");
  await caja.getByRole("button", { name: "Agregar" }).click();
  await caja.getByRole("button", { name: "Sumar uno" }).click();
  await producto(page, "Gin Maradona").getByRole("button", { name: "Agregar" }).click();

  await page.locator("#ver").click();
  await expect(page.locator("#hoja")).toBeVisible();
  await expect(page.locator("#tot2")).toHaveText("$135.000");

  const enviar = page.locator("#enviar");
  await expect(enviar).toHaveAttribute("aria-disabled", "true");
  await expect(page.locator("#falta")).toHaveText("Falta tu nombre y apellido.");

  await page.getByLabel("Te lo llevamos").check();
  await page.locator("#nom").fill("Marta Gómez");
  await expect(page.locator("#falta")).toHaveText("Falta la dirección.");
  await page.locator("#dir").fill("Calle 62 1234");
  await page.locator("#cuando").selectOption("Para Nochebuena (antes del 24/12)");
  await page.getByLabel("Es para regalo").check();

  await expect(enviar).toHaveAttribute("aria-disabled", "false");
  const href = (await enviar.getAttribute("href")) ?? "";
  expect(href.startsWith("https://wa.me/5492262535327?text=")).toBe(true);
  const texto = decodeURIComponent(href.split("?text=")[1]);
  expect(texto).toContain("*PEDIDO DE PRUEBA*");
  expect(texto).toContain("*Pedido para Tirso*");
  expect(texto).toContain("• 2 × Estuche Jorge Rubio Privado x2: $93.000");
  expect(texto).toContain("• 1 × Gin Maradona: $42.000");
  expect(texto).toContain("*Total: $135.000*");
  expect(texto).toContain("Para: Para Nochebuena (antes del 24/12)");
  expect(texto).toContain("Dirección: Calle 62 1234");
  expect(texto).toContain("Es para regalo");
});

test("Ofrece Nochebuena y fin de año en diciembre, y el buscador encuentra por bebida", async ({ page }) => {
  const opciones = await page.locator("#cuando option").allTextContents();
  expect(opciones[0]).toBe("Lo antes posible");
  expect(opciones).toContain("Para Nochebuena (antes del 24/12)");
  expect(opciones).toContain("Para fin de año (antes del 31/12)");

  await page.locator("#buscar").fill("gin");
  await expect(page.locator(".prod")).toHaveCount(4);
  await page.locator("#buscar").fill("algo que no hay");
  await expect(page.locator(".vacio")).toBeVisible();
});

test("El pedido sigue ahí si se recarga la página", async ({ page }) => {
  await producto(page, "Buhero Negro").getByRole("button", { name: "Agregar" }).click();
  await page.reload();
  await expect(page.locator("#cant")).toHaveText("Ver pedido (1)");
});
