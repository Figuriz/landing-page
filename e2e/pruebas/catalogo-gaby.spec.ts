import { expect, test, type Page } from "@playwright/test";

// Ejemplo para Gaby (/demos/gaby): frutería de Necochea con las fotos y precios que mandó por WhatsApp.
// Cada producto muestra su foto, y el pedido se arma y sale por WhatsApp como en las otras demos. Corre en celular, tablet y PC.

const producto = (page: Page, nombre: string) =>
  page.locator(".prod").filter({ has: page.locator(".n").getByText(nombre, { exact: true }) });

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-14T10:00:00-03:00"));
  await page.goto("/demos/gaby");
});

test("Cada producto muestra su foto y todas cargan", async ({ page }) => {
  const fotos = page.locator(".prod img.foto");
  const cuantos = await page.locator(".prod").count();
  expect(cuantos).toBeGreaterThan(30);
  await expect(fotos).toHaveCount(cuantos);
  for (const foto of await fotos.all()) {
    await foto.scrollIntoViewIfNeeded();
    await expect(foto).toHaveJSProperty("complete", true);
    expect(await foto.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  }
  // La foto lleva el nombre del producto para quien no la ve.
  await expect(producto(page, "Cereza").locator("img.foto")).toHaveAttribute("alt", "Cereza");
  // La foto no aplasta el precio ni el botón: la tarjeta no se sale de la pantalla.
  const ancho = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(ancho).toBeLessThanOrEqual(0);
});

test("Lleva el nombre de la verdulería y la foto del local como logo", async ({ page }) => {
  await expect(page).toHaveTitle(/Verdulería G&P/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Verdulería G&P");
  const logo = page.locator("img.logo");
  await expect(logo).toHaveAttribute("src", "/demos/gaby/local.webp");
  await expect(logo).toHaveJSProperty("complete", true);
  expect(await logo.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
});

test("Arma un pedido con sus precios y lo manda a su WhatsApp", async ({ page }) => {
  const cereza = producto(page, "Cereza");
  await cereza.getByRole("button", { name: "Agregar" }).click();
  await expect(cereza.locator(".cantidad b")).toHaveText("1 kg");
  await cereza.getByRole("button", { name: "Quitar medio kilo" }).click();
  await expect(cereza.locator(".cantidad b")).toHaveText("0,5 kg");

  await producto(page, "Tomate grande").getByRole("button", { name: "Agregar" }).click();
  const choclo = producto(page, "Choclo Santa Fe");
  await choclo.getByRole("button", { name: "Agregar" }).click();
  await choclo.getByRole("button", { name: "Sumar uno" }).click();
  await choclo.getByRole("button", { name: "Sumar uno" }).click();
  await producto(page, "Ensalada cocida").getByRole("button", { name: "Agregar" }).click();

  await page.locator("#ver").click();
  // 0,5 × 12.000 + 1 × 2.500 + 3 × 2.500 + 5.000
  await expect(page.locator("#tot2")).toHaveText("$21.000");
  await page.locator("#dir").fill("Calle 59 1234");
  await page.locator("#nom").fill("Marta Gómez");

  const href = (await page.locator("#enviar").getAttribute("href")) ?? "";
  expect(href.startsWith("https://wa.me/5492262588742?text=")).toBe(true);
  const texto = decodeURIComponent(href.split("?text=")[1]);
  expect(texto).toContain("*Pedido para Verdulería G&P*");
  expect(texto).toContain("• 0,5 kg × Cereza: $6.000");
  expect(texto).toContain("• 1 kg × Tomate grande: $2.500");
  expect(texto).toContain("• 3 × Choclo Santa Fe: $7.500");
  expect(texto).toContain("• 1 × Ensalada cocida: $5.000");
  expect(texto).toContain("*Total aproximado: $21.000*");
});

test("El buscador filtra y deja la foto de lo que encuentra", async ({ page }) => {
  await page.locator("#buscar").fill("tomate");
  await expect(page.locator(".prod")).toHaveCount(3);
  await expect(page.locator(".prod img.foto")).toHaveCount(3);
});
