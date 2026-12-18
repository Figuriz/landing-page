import { expect, test, type Page } from "@playwright/test";

// Ejemplo para Choco Market (/demos/choco-market): fiambrería de Rafael Calzada (fiambres y quesos, bebidas y golosinas).
// Todavía sin su lista: productos y precios de muestra. Lo propio de este ejemplo: fiambres y quesos se piden por peso
// de a 100 g (Agregar pone 200 g), las ofertas de la semana van primero con su etiqueta y, si hay fiambre,
// se elige si va cortado finito o grueso. Corre en celular, tablet y PC.

const producto = (page: Page, nombre: string) =>
  page.locator(".prod").filter({ has: page.locator(".n", { hasText: nombre }) });

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-18T11:00:00-03:00"));
  await page.goto("/demos/choco-market");
});

test("Lleva su nombre y avisa que es un ejemplo con precios de muestra", async ({ page }) => {
  await expect(page).toHaveTitle(/Choco Market/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Choco Market");
  await expect(page.getByRole("img", { name: "Logo de Choco Market" })).toBeVisible();
  await expect(page.locator(".muestra")).toContainText("precios son de muestra");
  const ancho = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(ancho).toBeLessThanOrEqual(0);
});

test("Arranca con las ofertas de la semana marcadas", async ({ page }) => {
  await expect(page.locator("section h2").first()).toHaveText("Ofertas de la semana");
  await expect(page.locator("#ofertas-de-la-semana .etq")).toHaveCount(3);
  await expect(producto(page, "Combo jamón y queso").locator(".p")).toHaveText("$7.500");
});

test("El fiambre se pide de a 100 g y el total sale aproximado", async ({ page }) => {
  const jamon = producto(page, "Jamón cocido");
  await jamon.getByRole("button", { name: "Agregar" }).click();
  await expect(jamon.locator(".cantidad b")).toHaveText("200 g");
  await jamon.getByRole("button", { name: "Sumar 100 gramos" }).click();
  await expect(jamon.locator(".cantidad b")).toHaveText("300 g");
  const queso = producto(page, "Queso de máquina");
  await queso.getByRole("button", { name: "Agregar" }).click();
  for (let i = 0; i < 8; i++) await queso.getByRole("button", { name: "Sumar 100 gramos" }).click();
  await expect(queso.locator(".cantidad b")).toHaveText("1 kg");

  await page.locator("#ver").click();
  await expect(page.locator("#totTxt")).toHaveText("Total aproximado");
  // 0,3 × 18.000 + 1 × 14.000
  await expect(page.locator("#tot2")).toHaveText("$19.400");
  await expect(page.locator("#corteBox")).toBeVisible();
});

test("Bajar de 200 g saca el fiambre del pedido", async ({ page }) => {
  const salame = producto(page, "Salame milán");
  await salame.getByRole("button", { name: "Agregar" }).click();
  await salame.getByRole("button", { name: "Quitar 100 gramos" }).click();
  await expect(salame.getByRole("button", { name: "Agregar" })).toBeVisible();
  await expect(page.locator("#ver")).toBeDisabled();
});

test("Arma una picada con envío y la manda a su WhatsApp", async ({ page }) => {
  await producto(page, "Picada para 4").getByRole("button", { name: "Agregar" }).click();
  await producto(page, "Cerveza lata 473 ml").getByRole("button", { name: "Agregar" }).click();
  await producto(page, "Cerveza lata 473 ml").getByRole("button", { name: "Sumar uno" }).click();
  await producto(page, "Bondiola feteada").getByRole("button", { name: "Agregar" }).click();

  await page.locator("#ver").click();
  // 28.000 + 2 × 2.500 + 0,2 × 22.000
  await expect(page.locator("#tot2")).toHaveText("$37.400");
  await page.locator('input[name="ent"][value="Envío a domicilio"]').check();
  await page.locator("#nom").fill("Laura Díaz");
  await expect(page.locator("#falta")).toHaveText("Falta la dirección.");
  await expect(page.locator("#enviar")).toHaveClass(/off/);
  await page.locator("#dir").fill("Av. San Martín 1200");
  await page.locator('input[name="corte"][value="Cortado grueso"]').check();
  await page.locator("#cuando").selectOption("Jueves 24/12");
  await expect(page.locator("#falta")).toHaveText("");

  const href = (await page.locator("#enviar").getAttribute("href")) ?? "";
  expect(href.startsWith("https://wa.me/5491100000000?text=")).toBe(true);
  const texto = decodeURIComponent(href.split("?text=")[1]);
  expect(texto).toContain("*PEDIDO DE PRUEBA*");
  expect(texto).toContain("*Pedido para Choco Market*");
  expect(texto).toContain("• 1 × Picada para 4: $28.000");
  expect(texto).toContain("• 2 × Cerveza lata 473 ml: $5.000");
  expect(texto).toContain("• 200 g × Bondiola feteada: $4.400");
  expect(texto).toContain("*Total aproximado: $37.400*");
  expect(texto).toContain("Para: Jueves 24/12");
  expect(texto).toContain("Entrega: envío a domicilio");
  expect(texto).toContain("Dirección: Av. San Martín 1200");
  expect(texto).toContain("Fiambre: cortado grueso");
});

test("Sin fiambre no pregunta cómo cortarlo", async ({ page }) => {
  await producto(page, "Picada para 2").getByRole("button", { name: "Agregar" }).click();
  await page.locator("#ver").click();
  await expect(page.locator("#corteBox")).toBeHidden();
  await expect(page.locator("#totTxt")).toHaveText("Total");
  await page.locator("#nom").fill("Pablo Gómez");
  const texto = decodeURIComponent(((await page.locator("#enviar").getAttribute("href")) ?? "").split("?text=")[1]);
  expect(texto).toContain("Entrega: retiro en el local");
  expect(texto).not.toContain("Fiambre:");
});

test("El buscador encuentra los quesos", async ({ page }) => {
  await page.locator("#buscar").fill("queso");
  await expect(producto(page, "Queso azul")).toBeVisible();
  await expect(producto(page, "Fernet 750 ml")).toHaveCount(0);
});
