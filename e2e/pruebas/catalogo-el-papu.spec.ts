import { expect, test, type Page } from "@playwright/test";

// Ejemplo del catálogo mayorista para Verdulería El Papu (/demos/el-papu): una verdulería arma su pedido por bulto
// cerrado o suelto y el botón abre WhatsApp de El Papu con todo escrito. Corre en celular, tablet y PC.

// Una forma de compra (bulto o suelto) de un producto por su nombre exacto.
const forma = (page: Page, nombre: string, cual: "bulto" | "suelto") =>
  page
    .locator(".prod")
    .filter({ has: page.locator(".n").getByText(nombre, { exact: true }) })
    .locator(".var")
    .filter({ hasText: cual === "bulto" ? "Bulto cerrado" : /Suelto|Por unidad/ });

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-10T11:00:00-03:00"));
  await page.goto("/demos/el-papu");
});

test("Están los 54 productos de la lista mayorista", async ({ page }) => {
  await expect(page.locator(".prod")).toHaveCount(54);
});

test("Arma un pedido mayorista con bulto y suelto y lo manda por WhatsApp a El Papu", async ({ page }) => {
  const tomate = forma(page, "Tomate redondo grande", "bulto");
  await tomate.getByRole("button", { name: "Agregar" }).click();
  await tomate.getByRole("button", { name: "Sumar uno" }).click();
  await forma(page, "Berenjena negra", "suelto").getByRole("button", { name: "Agregar" }).click();
  await forma(page, "Sandía", "suelto").getByRole("button", { name: "Agregar" }).click();

  await page.locator("#ver").click();
  await expect(page.locator("#hoja")).toBeVisible();
  await expect(page.locator("#tot2")).toHaveText("$66.300");

  const enviar = page.locator("#enviar");
  await expect(enviar).toHaveAttribute("aria-disabled", "true");
  await expect(page.locator("#falta")).toHaveText("Falta el nombre de tu verdulería.");
  await page.locator("#verd").fill("Verdulería Don Pepe");
  await expect(page.locator("#falta")).toHaveText("Falta tu nombre.");
  await page.locator("#nom").fill("Carla");
  await page.getByLabel("Envío a mi verdulería").check();
  await expect(page.locator("#falta")).toHaveText("Falta la dirección.");
  await page.locator("#dir").fill("San Martín 2500");
  await page.locator("#cuando").selectOption("Mañana a la mañana");

  await expect(enviar).toHaveAttribute("aria-disabled", "false");
  const href = (await enviar.getAttribute("href")) ?? "";
  expect(href.startsWith("https://wa.me/5493426293237?text=")).toBe(true);
  const texto = decodeURIComponent(href.split("?text=")[1]);
  expect(texto).toContain("*PEDIDO DE PRUEBA*");
  expect(texto).toContain("*Pedido mayorista para El Papu*");
  expect(texto).toContain("• 2 × Tomate redondo grande (bulto cerrado): $60.000");
  expect(texto).toContain("• 1 × Berenjena negra (suelto, el kilo): $2.500");
  expect(texto).toContain("• 1 × Sandía: $3.800");
  expect(texto).toContain("*Total: $66.300*");
  expect(texto).toContain("Verdulería: Verdulería Don Pepe");
  expect(texto).toContain("Para: Mañana a la mañana");
  expect(texto).toContain("Dirección: San Martín 2500");
});

test("El buscador encuentra por producto y el pedido sigue al recargar", async ({ page }) => {
  await page.locator("#buscar").fill("banana");
  await expect(page.locator(".prod")).toHaveCount(4);
  await page.locator("#buscar").fill("");
  await forma(page, "Palta Cabana", "bulto").getByRole("button", { name: "Agregar" }).click();
  await page.reload();
  await expect(page.locator("#cant")).toHaveText("Ver pedido (1)");
});
