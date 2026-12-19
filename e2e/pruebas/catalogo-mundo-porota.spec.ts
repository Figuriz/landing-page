import { expect, test, type Page } from "@playwright/test";

// Ejemplo para Mundo Porota (/demos/mundo-porota): cocina sin gluten de Miramar con menú semanal de viandas.
// Lleva el menú que mandaron (lunes 21 a jueves 24/12, clásico o vegetariano, $10.500 cada vianda);
// el viernes 25 no cocinan. Corre en celular, tablet y PC.

const plato = (page: Page, clave: string) => page.locator(`.prod[data-plato="${clave}"]`);

test.beforeEach(async ({ page }) => {
  await page.goto("/demos/mundo-porota");
});

test("Lleva su nombre, su logo y su menú de la semana", async ({ page }) => {
  await expect(page).toHaveTitle(/Mundo Porota/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Mundo Porota");
  const logo = page.locator("img.logo");
  await expect(logo).toHaveAttribute("src", "/demos/mundo-porota/logo.webp");
  await expect(logo).toHaveJSProperty("complete", true);
  expect(await logo.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  await expect(page.locator("header")).toContainText("Sin gluten");
  await expect(page.locator("header")).toContainText("$49.900");
  // 2 platos de lunes a miércoles y 1 el jueves (mismo menú para vegetarianos).
  await expect(page.locator(".prod")).toHaveCount(7);
  await expect(page.locator("#jueves .prod")).toHaveCount(1);
  await expect(page.locator("#viernes")).toContainText("Descansamos");
  await expect(plato(page, "lunes-veg")).toContainText("Milanesa de berenjena rellena de queso");
  await expect(plato(page, "lunes-veg").locator(".p")).toHaveText("$10.500");
  const ancho = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(ancho).toBeLessThanOrEqual(0);
});

test("Arma el pedido por días con el total y lo manda a su WhatsApp", async ({ page }) => {
  const lunes = plato(page, "lunes-clasico");
  await lunes.getByRole("button", { name: "Agregar" }).click();
  await lunes.getByRole("button", { name: "Sumar una" }).click();
  await expect(lunes.locator(".cantidad b")).toHaveText("2");
  await plato(page, "miercoles-veg").getByRole("button", { name: "Agregar" }).click();
  await plato(page, "jueves").getByRole("button", { name: "Agregar" }).click();
  await expect(page.locator("#cant")).toHaveText("Ver pedido (4 viandas)");

  await page.locator("#ver").click();
  // 4 × 10.500
  await expect(page.locator("#tot2")).toHaveText("$42.000");
  await page.locator("#nom").fill("Laura Díaz");
  await page.locator("#cena").check();

  const href = (await page.locator("#enviar").getAttribute("href")) ?? "";
  expect(href.startsWith("https://wa.me/5492291472858?text=")).toBe(true);
  const texto = decodeURIComponent(href.split("?text=")[1]);
  expect(texto).toContain("*Pedido para Mundo Porota*");
  expect(texto).toContain("• 2 × Lunes 21/12, clásico: Milanesa de pollo: $21.000");
  expect(texto).toContain("• 1 × Miércoles 23/12, vegetariano: Rollitos de zucchini rellenos de queso: $10.500");
  expect(texto).toContain("• 1 × Jueves 24/12, clásico y vegetariano: Empanadas integrales de cebolla y queso: $10.500");
  expect(texto).toContain("*Total: $42.000*");
  expect(texto).toContain("Entrega: paso a retirar");
  expect(texto).toContain("Quiero que me pasen el menú opcional para la cena");
  // Los días salen en orden aunque se agreguen salteados.
  expect(texto.indexOf("Lunes")).toBeLessThan(texto.indexOf("Miércoles"));
});

test("Con envío pide la dirección antes de dejar mandar", async ({ page }) => {
  await plato(page, "martes-veg").getByRole("button", { name: "Agregar" }).click();
  await page.locator("#ver").click();
  await page.locator("#nom").fill("Laura Díaz");
  await page.getByText("Envío", { exact: true }).click();
  await expect(page.locator("#falta")).toHaveText("Falta la dirección.");
  await expect(page.locator("#enviar")).toHaveAttribute("aria-disabled", "true");
  await page.locator("#dir").fill("Calle 21 1234");
  await expect(page.locator("#falta")).toHaveText("");
  const texto = decodeURIComponent(((await page.locator("#enviar").getAttribute("href")) ?? "").split("?text=")[1]);
  expect(texto).toContain("Dirección: Calle 21 1234");
});

test("El buscador encuentra los platos vegetarianos", async ({ page }) => {
  await page.locator("#buscar").fill("vegetariano");
  await expect(page.locator(".prod")).toHaveCount(4);
});
