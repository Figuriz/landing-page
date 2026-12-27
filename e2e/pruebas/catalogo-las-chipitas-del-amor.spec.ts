import { expect, test, type Page } from "@playwright/test";

// Ejemplo para Gaby Gómez (/demos/las-chipitas-del-amor): chipá casera, calle 81 nº 273 de Necochea.
// Los precios los pasó ella: $8.000 la tradicional y $9.000 las especiales, por 1/4 kilo.
// También las vende frizadas, listas para hornear.
// Corre en celular, tablet y PC.

const producto = (page: Page, nombre: string) =>
  page.locator(".prod").filter({ has: page.locator(".n").getByText(nombre, { exact: true }) });

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-27T11:00:00-03:00"));
  await page.goto("/demos/las-chipitas-del-amor");
});

test("Muestra la tradicional y las cuatro rellenas con sus precios", async ({ page }) => {
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Las Chipitas del Amor");
  await expect(page.locator(".prod")).toHaveCount(6);
  await expect(producto(page, "Chipá tradicional").locator(".p")).toHaveText("$8.000 el 1/4 kilo");
  for (const sabor of ["mozzarella y jamón", "roquefort", "bondiola", "panceta y cheddar"]) {
    await expect(producto(page, `Rellena de ${sabor}`).locator(".p")).toHaveText("$9.000 el 1/4 kilo");
  }
});

test("Cargan el logo y las fotos, y nada se sale de la pantalla", async ({ page }) => {
  const fotos = page.locator("img.logo, .prod img.foto");
  await expect(fotos).toHaveCount(4);
  for (const foto of await fotos.all()) {
    await foto.scrollIntoViewIfNeeded();
    await expect(foto).toHaveJSProperty("complete", true);
    expect(await foto.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  }
  const sobra = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(sobra).toBeLessThanOrEqual(0);
});

test("Arma un pedido por cuartos de kilo y le llega a su WhatsApp", async ({ page }) => {
  await producto(page, "Chipá tradicional").getByRole("button", { name: "Agregar" }).click();
  const rellena = producto(page, "Rellena de mozzarella y jamón");
  await rellena.getByRole("button", { name: "Agregar" }).click();
  await expect(rellena.locator(".cantidad b")).toHaveText("1/4 kg");
  await rellena.getByRole("button", { name: "Sumar 1/4 kilo" }).click();
  await expect(rellena.locator(".cantidad b")).toHaveText("1/2 kg");

  await page.locator("#ver").click();
  await expect(page.locator("#tot2")).toHaveText("$26.000");
  await expect(page.locator("#falta")).toHaveText("Falta tu nombre y apellido.");
  await expect(page.locator("#enviar")).toHaveClass(/off/);
  await page.locator('input[name="coc"][value="Frizadas para hornear"]').check();
  await page.locator("#cuando").selectOption("Jueves 31/12");
  await page.locator("#nom").fill("Laura Díaz");

  const href = (await page.locator("#enviar").getAttribute("href")) ?? "";
  expect(href.startsWith("https://wa.me/5492236040119?text=")).toBe(true);
  const texto = decodeURIComponent(href.split("?text=")[1]);
  expect(texto).toContain("*PEDIDO DE PRUEBA*");
  expect(texto).toContain("• 1/4 kg × Chipá tradicional: $8.000");
  expect(texto).toContain("• 1/2 kg × Rellena de mozzarella y jamón: $18.000");
  expect(texto).toContain("*Total: $26.000*");
  expect(texto).toContain("Cómo: frizadas para hornear");
  expect(texto).toContain("Para: Jueves 31/12");
  expect(texto).toContain("Entrega: lo paso a buscar (calle 81 nº 273)");
});

test("Con envío pide la dirección", async ({ page }) => {
  await producto(page, "Rellena de roquefort").getByRole("button", { name: "Agregar" }).click();
  await page.locator("#ver").click();
  await expect(page.locator("#dirBox")).toBeHidden();
  await page.locator('input[name="ent"][value="Envío"]').check();
  await page.locator("#nom").fill("Pablo Ruiz");
  await expect(page.locator("#falta")).toHaveText("Falta la dirección.");
  await page.locator("#dir").fill("Calle 60 nº 1234");
  await expect(page.locator("#falta")).toHaveText("");
  const texto = decodeURIComponent(((await page.locator("#enviar").getAttribute("href")) ?? "").split("?text=")[1]);
  expect(texto).toContain("Entrega: envío a domicilio");
  expect(texto).toContain("Dirección: Calle 60 nº 1234");
});

test("Más de un kilo se lee bien y se puede volver a cero", async ({ page }) => {
  const tradicional = producto(page, "Chipá tradicional");
  await tradicional.getByRole("button", { name: "Agregar" }).click();
  for (let i = 0; i < 4; i++) await tradicional.getByRole("button", { name: "Sumar 1/4 kilo" }).click();
  await expect(tradicional.locator(".cantidad b")).toHaveText("1 y 1/4 kg");
  await expect(page.locator("#total")).toHaveText("$40.000");
  for (let i = 0; i < 5; i++) await tradicional.getByRole("button", { name: "Quitar 1/4 kilo" }).click();
  await expect(tradicional.getByRole("button", { name: "Agregar" })).toBeVisible();
  await expect(page.locator("#ver")).toBeDisabled();
});

test("El pan de chipá va por unidad y queda con el precio a confirmar", async ({ page }) => {
  const pan = producto(page, "Pan de chipá");
  await expect(pan.locator(".p")).toHaveText("Precio a confirmar");
  await pan.getByRole("button", { name: "Agregar" }).click();
  await pan.getByRole("button", { name: "Sumar uno" }).click();
  await expect(pan.locator(".cantidad b")).toHaveText("2");
  await producto(page, "Chipá tradicional").getByRole("button", { name: "Agregar" }).click();
  await page.locator("#ver").click();
  await expect(page.locator("#tot2")).toHaveText("$8.000");
  await page.locator("#nom").fill("Ana Paz");
  const texto = decodeURIComponent(((await page.locator("#enviar").getAttribute("href")) ?? "").split("?text=")[1]);
  expect(texto).toContain("• 2 × Pan de chipá: a confirmar");
});
