import { expect, test, type Page } from "@playwright/test";

// Ejemplo del catálogo para Papelera Costa Sur (/demos/papelera-costa-sur): armar un pedido como lo haría un cliente
// y que el botón abra WhatsApp de la papelera con todo escrito. Corre en celular, tablet y PC.

const producto = (page: Page, nombre: string) =>
  page.locator(".prod").filter({ has: page.locator(".n").getByText(nombre, { exact: true }) });

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-10T11:00:00-03:00"));
  await page.goto("/demos/papelera-costa-sur");
});

test("Arma un pedido de descartables con envío y lo manda por WhatsApp a la papelera", async ({ page }) => {
  const cloro = producto(page, "Bandeja de aluminio F-70");
  await cloro.getByRole("button", { name: "Agregar" }).click();
  await producto(page, "Vaso plástico 180 cc").getByRole("button", { name: "Agregar" }).click();
  const lavandina = producto(page, "Film adherente 38 cm");
  await lavandina.getByRole("button", { name: "Agregar" }).click();
  await lavandina.getByRole("button", { name: "Sumar uno" }).click();

  await page.locator("#ver").click();
  await expect(page.locator("#hoja")).toBeVisible();
  await expect(page.locator("#tot2")).toHaveText("$69.400");

  // Arranca con envío: pide nombre y dirección.
  const enviar = page.locator("#enviar");
  await expect(enviar).toHaveAttribute("aria-disabled", "true");
  await expect(page.locator("#falta")).toHaveText("Falta la dirección.");
  await page.locator("#dir").fill("Calle 59 3100");
  await expect(page.locator("#falta")).toHaveText("Falta tu nombre y apellido.");
  await page.locator("#nom").fill("Laura Pérez");
  await page.locator("#cuando").selectOption("Mañana a la mañana");

  await expect(enviar).toHaveAttribute("aria-disabled", "false");
  const href = (await enviar.getAttribute("href")) ?? "";
  expect(href.startsWith("https://wa.me/5492262300017?text=")).toBe(true);
  const texto = decodeURIComponent(href.split("?text=")[1]);
  expect(texto).toContain("*PEDIDO DE PRUEBA*");
  expect(texto).toContain("*Pedido para Papelera Costa Sur*");
  expect(texto).toContain("• 1 × Bandeja de aluminio F-70: $16.500");
  expect(texto).toContain("• 1 × Vaso plástico 180 cc: $3.900");
  expect(texto).toContain("• 2 × Film adherente 38 cm: $49.000");
  expect(texto).toContain("*Total: $69.400*");
  expect(texto).toContain("Para: Mañana a la mañana");
  expect(texto).toContain("Dirección: Calle 59 3100");

  // Con retiro en el local ya no pide dirección.
  await page.getByLabel("Retiro en el local").check();
  await expect(page.locator("#dirBox")).toBeHidden();
  const texto2 = decodeURIComponent(((await enviar.getAttribute("href")) ?? "").split("?text=")[1]);
  expect(texto2).toContain("Entrega: retiro en el local");
});

test("El buscador encuentra productos y el pedido sigue al recargar", async ({ page }) => {
  await page.locator("#buscar").fill("bolsa");
  await expect(page.locator(".prod")).toHaveCount(5);
  await page.locator("#buscar").fill("");
  await producto(page, "Servilletas 30 × 30").getByRole("button", { name: "Agregar" }).click();
  await page.reload();
  await expect(page.locator("#cant")).toHaveText("Ver pedido (1)");
});
