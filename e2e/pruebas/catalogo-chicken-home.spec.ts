import { expect, test, type Page } from "@playwright/test";

// Ejemplo del catálogo de combos de pollo y huevos para Chicken Home, de Belén (/demos/chicken-home): el cliente arma un pedido con combos,
// respeta el stock, elige el día de retiro (15:30 a 16:00) y el botón abre el WhatsApp de Belén con todo escrito.
// Corre en celular, tablet y PC.

const prod = (page: Page, nombre: string) =>
  page.locator(".prod").filter({ has: page.locator(".n").getByText(nombre, { exact: true }) });

test.beforeEach(async ({ page }) => {
  // Lunes 14/12/2026 a las 11.
  await page.clock.setFixedTime(new Date("2026-12-14T11:00:00-03:00"));
  await page.goto("/demos/chicken-home");
});

test("Están los combos y los productos, sin mostrar cuánto queda", async ({ page }) => {
  await expect(page.locator(".prod")).toHaveCount(10);
  // No se muestra cuánto queda, solo "Sin stock" cuando no hay.
  await expect(page.getByText(/Quedan/)).toHaveCount(0);
  await expect(prod(page, "Combo Familiar").locator(".stock")).toHaveCount(0);
  await expect(prod(page, "Combo Freezer").locator(".stock")).toHaveText("Sin stock");
  await expect(prod(page, "Combo Freezer").getByRole("button", { name: "Combo Freezer sin stock" })).toBeDisabled();
});

test("Arma un pedido con combos y lo manda por WhatsApp a Belén para retirar", async ({ page }) => {
  const familiar = prod(page, "Combo Familiar");
  await familiar.getByRole("button", { name: "Agregar" }).click();
  await familiar.getByRole("button", { name: "Sumar uno" }).click();
  await prod(page, "Milanesas").getByRole("button", { name: "Agregar" }).click();
  await prod(page, "Maple de huevos x30").getByRole("button", { name: "Agregar" }).click();

  await page.locator("#ver").click();
  await expect(page.locator("#hoja")).toBeVisible();
  // 2 × 41.000 + 1 kg × 8.900 + 7.500
  await expect(page.locator("#tot2")).toHaveText("$98.400");

  const enviar = page.locator("#enviar");
  await expect(enviar).toHaveAttribute("aria-disabled", "true");
  await expect(page.locator("#falta")).toHaveText("Falta tu nombre y apellido.");
  await page.locator("#nom").fill("Carla Gómez");
  await page.locator("#dia").selectOption("Mañana, martes 15/12");

  await expect(enviar).toHaveAttribute("aria-disabled", "false");
  const href = (await enviar.getAttribute("href")) ?? "";
  expect(href.startsWith("https://wa.me/5492262335131?text=")).toBe(true);
  const texto = decodeURIComponent(href.split("?text=")[1]);
  expect(texto).toContain("*PEDIDO DE PRUEBA*");
  expect(texto).toContain("*Pedido para Chicken Home*");
  expect(texto).toContain("• 2 × Combo Familiar: $82.000");
  expect(texto).toContain("• 1 kg × Milanesas: $8.900");
  expect(texto).toContain("• 1 × Maple de huevos x30: $7.500");
  expect(texto).toContain("*Total aproximado: $98.400*");
  expect(texto).toContain("Nombre: Carla Gómez");
  expect(texto).toContain("Retira: Mañana, martes 15/12, de 15:30 a 16:00");
});

test("No deja pedir más de lo que hay en stock", async ({ page }) => {
  const completo = prod(page, "Combo Completo");
  await completo.getByRole("button", { name: "Agregar" }).click();
  for (let i = 0; i < 3; i++) await completo.getByRole("button", { name: "Sumar uno" }).click();
  await expect(completo.locator(".cantidad b")).toHaveText("4");
  await expect(completo.getByRole("button", { name: "Sumar uno" })).toBeDisabled();
});

test("El buscador encuentra combos y el pedido sigue al recargar", async ({ page }) => {
  await page.locator("#buscar").fill("combo");
  await expect(page.locator(".prod")).toHaveCount(4);
  await page.locator("#buscar").fill("");
  await prod(page, "Bolsa de supremas 5 kg").getByRole("button", { name: "Agregar" }).click();
  await page.reload();
  await expect(page.locator("#cant")).toHaveText("Ver pedido (1)");
});
