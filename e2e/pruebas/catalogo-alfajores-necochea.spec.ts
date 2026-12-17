import { expect, test, type Page } from "@playwright/test";

// Ejemplo para Alfajores Necochea (/demos/alfajores-necochea): alfajores, chocolates y cajas para regalar,
// peatonal 83 # 220 de Necochea. Usa las fotos de su Instagram; los precios son de muestra.
// Lo propio de este ejemplo: la sección "Para regalar", marcar que es para regalo con el mensaje de la tarjeta
// y el envío a otra ciudad (les compran desde afuera). Corre en celular, tablet y PC.

const producto = (page: Page, nombre: string) =>
  page.locator(".prod").filter({ has: page.locator(".n").getByText(nombre, { exact: true }) });

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-17T11:00:00-03:00"));
  await page.goto("/demos/alfajores-necochea");
});

test("Lleva su nombre, su logo y avisa que los precios son de muestra", async ({ page }) => {
  await expect(page).toHaveTitle(/Alfajores Necochea/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Alfajores Necochea");
  const logo = page.locator("img.logo");
  await expect(logo).toHaveAttribute("src", "/demos/alfajores-necochea/logo.webp");
  await expect(logo).toHaveJSProperty("complete", true);
  expect(await logo.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  await expect(page.locator(".muestra")).toContainText("precios son de muestra");
});

test("Arranca con las cajas para regalar y todas las fotos cargan", async ({ page }) => {
  await expect(page.locator("section h2").first()).toHaveText("Para regalar");
  await expect(page.locator("#para-regalar .prod")).toHaveCount(6);
  const fotos = page.locator(".prod img.foto");
  await expect(fotos).toHaveCount(16);
  for (const foto of await fotos.all()) {
    await foto.scrollIntoViewIfNeeded();
    await expect(foto).toHaveJSProperty("complete", true);
    expect(await foto.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  }
  const ancho = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(ancho).toBeLessThanOrEqual(0);
});

test("Arma un regalo con tarjeta y lo manda a su WhatsApp", async ({ page }) => {
  const caja = producto(page, "Caja Necochea x 6 alfajores");
  await caja.getByRole("button", { name: "Agregar" }).click();
  await caja.getByRole("button", { name: "Sumar uno" }).click();
  await expect(caja.locator(".cantidad b")).toHaveText("2");
  await producto(page, "Alfajor triple").getByRole("button", { name: "Agregar" }).click();

  await page.locator("#ver").click();
  // 2 × 16.000 + 3.500
  await expect(page.locator("#tot2")).toHaveText("$35.500");
  await expect(page.locator("#tarjetaBox")).toBeHidden();
  await page.locator("#regalo").check();
  await page.locator("#tarjeta").fill("¡Feliz Navidad, Ana!");
  await page.locator("#cuando").selectOption("Miércoles 23/12");
  await page.locator("#nom").fill("Laura Díaz");

  const href = (await page.locator("#enviar").getAttribute("href")) ?? "";
  expect(href.startsWith("https://wa.me/5492262628454?text=")).toBe(true);
  const texto = decodeURIComponent(href.split("?text=")[1]);
  expect(texto).toContain("*Pedido para Alfajores Necochea*");
  expect(texto).toContain("• 2 × Caja Necochea x 6 alfajores: $32.000");
  expect(texto).toContain("• 1 × Alfajor triple: $3.500");
  expect(texto).toContain("*Total: $35.500*");
  expect(texto).toContain("Para: Miércoles 23/12");
  expect(texto).toContain("Entrega: retiro en el local (peatonal 83 # 220)");
  expect(texto).toContain('Es para regalo. Tarjeta: "¡Feliz Navidad, Ana!"');
});

test("Envío a otra ciudad pide la dirección con ciudad y código postal", async ({ page }) => {
  await producto(page, "Canasta de bombones").getByRole("button", { name: "Agregar" }).click();
  await page.locator("#ver").click();
  await page.locator('input[name="ent"][value="Envío a otra ciudad"]').check();
  await expect(page.locator("#dirT")).toHaveText("Dirección, ciudad y código postal");
  await page.locator("#nom").fill("Pablo Gómez");
  await expect(page.locator("#falta")).toHaveText("Falta la dirección.");
  await expect(page.locator("#enviar")).toHaveClass(/off/);
  await page.locator("#dir").fill("Av. Rivadavia 1234, CABA, 1406");
  await expect(page.locator("#falta")).toHaveText("");
  const texto = decodeURIComponent(((await page.locator("#enviar").getAttribute("href")) ?? "").split("?text=")[1]);
  expect(texto).toContain("Entrega: envío a otra ciudad");
  expect(texto).toContain("Dirección: Av. Rivadavia 1234, CABA, 1406");
  expect(texto).not.toContain("Es para regalo");
});

test("Los bombones van por kilo y el total sale aproximado", async ({ page }) => {
  await producto(page, "Bombones surtidos").getByRole("button", { name: "Agregar" }).click();
  await expect(producto(page, "Bombones surtidos").locator(".cantidad b")).toHaveText("1 kg");
  await producto(page, "Bombones surtidos").getByRole("button", { name: "Quitar medio kilo" }).click();
  await expect(producto(page, "Bombones surtidos").locator(".cantidad b")).toHaveText("0,5 kg");
  await page.locator("#ver").click();
  await expect(page.locator("#totTxt")).toHaveText("Total aproximado");
  await expect(page.locator("#tot2")).toHaveText("$24.000");
});

test("Para cuándo arranca con lo antes posible y hoy", async ({ page }) => {
  await producto(page, "Trufas").getByRole("button", { name: "Agregar" }).click();
  await page.locator("#ver").click();
  const dias = await page.locator("#cuando option").allTextContents();
  expect(dias.slice(0, 3)).toEqual(["Lo antes posible", "Hoy jueves 17/12", "Mañana viernes 18/12"]);
});

test("El buscador encuentra los alfajores", async ({ page }) => {
  await page.locator("#buscar").fill("alfajor");
  await expect(page.locator(".prod").first()).toBeVisible();
  await expect(producto(page, "Alfajor triple")).toBeVisible();
  await expect(producto(page, "Bombones surtidos")).toHaveCount(0);
});
