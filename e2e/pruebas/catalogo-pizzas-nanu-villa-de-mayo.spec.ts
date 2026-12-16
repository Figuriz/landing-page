import { expect, test, type Page } from "@playwright/test";

// Ejemplo para Pizza Nanu de Villa de Mayo (/demos/pizzas-nanu-villa-de-mayo): la carta de las placas de Narella,
// con las fotos de pizzas que mandó por WhatsApp, y arriba la elección Pizzas / Helados en un solo link (#helados abre los helados).
// El pedido puede llevar pizzas y helados juntos y sale por WhatsApp al 11 6553-4476. Corre en celular, tablet y PC.

const URL = "/demos/pizzas-nanu-villa-de-mayo";
const prod = (page: Page, nombre: string) =>
  page.locator(".prod").filter({ has: page.locator(".n").getByText(nombre, { exact: true }) });
const textoWhatsApp = async (page: Page) =>
  decodeURIComponent(((await page.locator("#enviar").getAttribute("href")) ?? "").split("?text=")[1] ?? "");

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-15T20:00:00-03:00"));
});

test("Arranca en Pizzas con toda la carta de las placas", async ({ page }) => {
  await page.goto(URL);
  await expect(page.getByRole("button", { name: /Pizzas/ })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: /Helados/ })).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator("#las-de-la-casa .prod")).toHaveCount(6);
  await expect(page.locator("#fugazzeta-rellena .prod")).toHaveCount(3);
  await expect(page.locator("#muzzarella .prod")).toHaveCount(15);
  await expect(page.locator("#jamon-y-mas .prod")).toHaveCount(16);
  await expect(page.locator("#gustos-nuevos .prod")).toHaveCount(12);
  await expect(page.locator("#empanadas .prod")).toHaveCount(3);
  await expect(prod(page, "Muzzarella").locator(".p")).toHaveText("$16.000");
  await expect(prod(page, "Pizza 4x4").locator(".p")).toHaveText("$21.000");
  await expect(prod(page, "Fugazzeta rellena, porción").locator(".p")).toHaveText("$5.500");
  await expect(prod(page, "Docena de empanadas").locator(".p")).toHaveText("$26.000");
});

test("Las pizzas vistosas llevan foto y todas las fotos cargan", async ({ page }) => {
  await page.goto(URL);
  for (const n of ["Pizza Nanu", "Pizza 4x4", "Peperoni", "Cochina", "Bacon", "Salchipapa", "Fugazzeta rellena completa", "Criolla simple", "Jamón crudo, rúcula y parmesano", "Docena de empanadas", "Jamón y morrón"]) {
    await expect(prod(page, n).locator("img.foto")).toHaveAttribute("alt", n);
  }
  const fotos = page.locator("img.foto, .grupo img, img.logo");
  for (const foto of await fotos.all()) {
    await foto.scrollIntoViewIfNeeded();
    await expect(foto).toHaveJSProperty("complete", true);
    expect(await foto.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  }
  const sobra = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(sobra).toBeLessThanOrEqual(0);
});

test("Tocar Helados muestra solo los helados, y #helados abre directo ahí", async ({ page }) => {
  await page.goto(URL);
  await page.getByRole("button", { name: /Helados/ }).first().click();
  await expect(page.getByRole("button", { name: /Helados/ }).first()).toHaveAttribute("aria-pressed", "true");
  await expect(page).toHaveURL(/#helados$/);
  await expect(prod(page, "Muzzarella")).toHaveCount(0);
  // Los 24 helados de las fotos de Narella, cada uno con su foto y su precio.
  await expect(page.locator("#lista .prod")).toHaveCount(24);
  await expect(page.locator("#lista .prod img.foto")).toHaveCount(24);
  await expect(prod(page, "Cucurucho dulce de leche").locator(".p")).toHaveText("$2.200");
  // Nombres que pasó Narella el 16/12 para cada foto.
  await expect(prod(page, "Paletón XXL americana")).toHaveCount(1);
  await expect(prod(page, "Palibom menta")).toHaveCount(1);
  await expect(prod(page, "Palicrem frutilla").locator(".p")).toHaveText("$600");
  await expect(prod(page, "Vasito de dulce de leche").locator(".p")).toHaveText("$2.000");
  await expect(prod(page, "Torta Queen frutilla americana").locator(".p")).toHaveText("$20.000");
  await expect(prod(page, "Pura Fruta uva").locator(".p")).toHaveText("$400");
  for (const foto of await page.locator("#lista img.foto").all()) {
    await foto.scrollIntoViewIfNeeded();
    expect(await foto.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  }

  await page.goto(URL + "#helados");
  await expect(page.getByRole("button", { name: /Helados/ }).first()).toHaveAttribute("aria-pressed", "true");
  await expect(prod(page, "Muzzarella")).toHaveCount(0);
});

test("Arma un pedido con pizza y helado y lo manda al WhatsApp de la pizzería", async ({ page }) => {
  await page.goto(URL);
  await prod(page, "Cochina").getByRole("button", { name: "Agregar" }).click();
  await prod(page, "Cochina").getByRole("button", { name: "Sumar uno" }).click();
  await prod(page, "Fugazzeta rellena, media").getByRole("button", { name: "Agregar" }).click();

  // Al pasar a Helados, lo elegido sigue en el pedido.
  await page.getByRole("button", { name: /Helados/ }).first().click();
  const helado = page.locator("#lista .prod").first();
  const nombreHelado = (await helado.locator(".n").textContent()) ?? "";
  const precioHelado = Number(((await helado.locator(".p").textContent()) ?? "").replace(/\D/g, ""));
  await helado.getByRole("button", { name: "Agregar" }).click();
  await expect(page.locator("#cant")).toHaveText("Ver pedido (4)");

  await page.locator("#ver").click();
  await expect(page.locator("#hoja")).toBeVisible();
  const total = 2 * 23000 + 17000 + precioHelado;
  const pesos = "$" + total.toLocaleString("es-AR");
  await expect(page.locator("#tot2")).toHaveText(pesos + " + envío");

  // Narella (15/12): el envío sale de $2.000 a $4.000 según la distancia y lo confirma por WhatsApp.
  await expect(page.locator("#avisoEnv")).toHaveText("El envío va de $2.000 a $4.000 según la distancia; te lo confirma la pizzería por WhatsApp.");
  const enviar = page.locator("#enviar");
  await expect(page.locator("#falta")).toHaveText("Falta la dirección.");
  await page.locator("#dir").fill("Amenábar 5100");
  await expect(page.locator("#falta")).toHaveText("Falta tu nombre y apellido.");
  await page.locator("#nom").fill("Lucía Pérez");
  await expect(enviar).toHaveAttribute("aria-disabled", "false");
  expect((await enviar.getAttribute("href")) ?? "").toMatch(/^https:\/\/wa\.me\/5491165534476\?text=/);

  const texto = await textoWhatsApp(page);
  expect(texto).toContain("*PEDIDO DE PRUEBA*");
  expect(texto).toContain("*Pedido para Pizza Nanu*");
  expect(texto).toContain("• 2 × Cochina: $46.000");
  expect(texto).toContain("• 1 × Fugazzeta rellena, media: $17.000");
  expect(texto).toContain(`• 1 × ${nombreHelado}:`);
  expect(texto).toContain(`*Total: ${pesos}* (+ envío)`);
  expect(texto).toContain("Entrega: delivery");
  expect(texto).toContain("Dirección: Amenábar 5100");
});

test("Con retiro no pide dirección y la 4x4 lleva los gustos en Aclaraciones", async ({ page }) => {
  await page.goto(URL);
  await prod(page, "Pizza 4x4").getByRole("button", { name: "Agregar" }).click();
  await page.locator("#ver").click();
  await page.getByLabel("Retiro en el local").check();
  await expect(page.locator("#dir")).toBeHidden();
  await expect(page.locator("#hoja")).toContainText("Amenábar 5258");
  await expect(page.locator("#tot2")).toHaveText("$21.000");
  await page.locator("#nom").fill("Marcos");
  await page.locator("#nota").fill("4x4: muzzarella, napolitana, jamón y morrón, 4 quesos");
  const texto = await textoWhatsApp(page);
  expect(texto).toContain("Entrega: retiro en el local");
  expect(texto).toContain("*Total: $21.000*");
  expect(texto).not.toContain("+ envío");
  expect(texto).toContain("Aclaraciones: 4x4: muzzarella, napolitana, jamón y morrón, 4 quesos");
});

test("El buscador encuentra por gusto y el pedido sigue al recargar", async ({ page }) => {
  await page.goto(URL);
  await page.locator("#buscar").fill("roquefort");
  await expect(page.locator(".prod")).toHaveCount(4);
  await page.locator("#buscar").fill("");
  await prod(page, "Pizza Nanu").getByRole("button", { name: "Agregar" }).click();
  await page.reload();
  await expect(page.locator("#cant")).toHaveText("Ver pedido (1)");
});
