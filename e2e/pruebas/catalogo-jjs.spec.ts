import { expect, test, type Page } from "@playwright/test";

// Ejemplo del catálogo para JJS Productos de limpieza (/demos/jjs): armar un pedido como lo haría un cliente
// y que el botón abra WhatsApp de JJS con todo escrito. Corre en celular, tablet y PC.

const producto = (page: Page, nombre: string) =>
  page.locator(".prod").filter({ has: page.locator(".n").getByText(nombre, { exact: true }) });

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-10T11:00:00-03:00"));
  await page.goto("/demos/jjs");
});

test("Arma un pedido de pileta con envío y lo manda por WhatsApp a JJS", async ({ page }) => {
  const cloro = producto(page, "Cloro granulado, balde de 10 kg");
  await cloro.getByRole("button", { name: "Agregar" }).click();
  await producto(page, "Alguicida").getByRole("button", { name: "Agregar" }).click();
  const lavandina = producto(page, "Lavandina");
  await lavandina.getByRole("button", { name: "Agregar" }).click();
  await lavandina.getByRole("button", { name: "Sumar uno" }).click();

  await page.locator("#ver").click();
  await expect(page.locator("#hoja")).toBeVisible();
  await expect(page.locator("#tot2")).toHaveText("$94.000");

  // Arranca con envío sin cargo: pide nombre y dirección.
  const enviar = page.locator("#enviar");
  await expect(enviar).toHaveAttribute("aria-disabled", "true");
  await expect(page.locator("#falta")).toHaveText("Falta la dirección.");
  await page.locator("#dir").fill("Calle 59 3100");
  await expect(page.locator("#falta")).toHaveText("Falta tu nombre y apellido.");
  await page.locator("#nom").fill("Laura Pérez");
  await page.locator("#cuando").selectOption("Mañana a la mañana");

  await expect(enviar).toHaveAttribute("aria-disabled", "false");
  const href = (await enviar.getAttribute("href")) ?? "";
  expect(href.startsWith("https://wa.me/5492262530853?text=")).toBe(true);
  const texto = decodeURIComponent(href.split("?text=")[1]);
  expect(texto).toContain("*PEDIDO DE PRUEBA*");
  expect(texto).toContain("*Pedido para JJS*");
  expect(texto).toContain("• 1 × Cloro granulado, balde de 10 kg: $68.000");
  expect(texto).toContain("• 1 × Alguicida: $14.800");
  expect(texto).toContain("• 2 × Lavandina: $11.200");
  expect(texto).toContain("*Total: $94.000*");
  expect(texto).toContain("Para: Mañana a la mañana");
  expect(texto).toContain("Dirección: Calle 59 3100");

  // Con retiro en el local ya no pide dirección.
  await page.getByLabel("Retiro en el local").check();
  await expect(page.locator("#dirBox")).toBeHidden();
  const texto2 = decodeURIComponent(((await enviar.getAttribute("href")) ?? "").split("?text=")[1]);
  expect(texto2).toContain("Entrega: retiro en el local");
});

test("El buscador encuentra productos y el pedido sigue al recargar", async ({ page }) => {
  await page.locator("#buscar").fill("cloro");
  await expect(page.locator(".prod")).toHaveCount(5);
  await page.locator("#buscar").fill("");
  await producto(page, "Detergente concentrado").getByRole("button", { name: "Agregar" }).click();
  await page.reload();
  await expect(page.locator("#cant")).toHaveText("Ver pedido (1)");
});
